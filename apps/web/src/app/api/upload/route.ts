import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export async function POST(request: Request) {
  try {
    const { filename, contentType, businessId } = await request.json();

    if (!filename || !contentType || !businessId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const r2Client = new S3Client({
      endpoint: process.env.R2_ENDPOINT!,
      region: "auto",
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID!,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
      },
    });

    const key = `businesses/${businessId}/${Date.now()}-${filename}`;
    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME!,
      Key: key,
      ContentType: contentType,
    });

    const signedUrl = await getSignedUrl(r2Client, command, { expiresIn: 300 });

    return NextResponse.json({
      uploadUrl: signedUrl,
      publicUrl: `${process.env.R2_PUBLIC_URL}/${key}`,
      key,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate upload URL" }, { status: 500 });
  }
}
