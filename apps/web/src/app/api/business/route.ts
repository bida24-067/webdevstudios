import { NextResponse } from "next/server";
import { loadBusinessConfig } from "@/configs";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const subdomain = searchParams.get("subdomain");

    if (!subdomain) {
      return NextResponse.json({ error: "subdomain required" }, { status: 400 });
    }

    const config = loadBusinessConfig(subdomain);
    if (!config) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    return NextResponse.json(config);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch business" }, { status: 500 });
  }
}
