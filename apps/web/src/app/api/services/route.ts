import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db";
import { services } from "@/schema";
import { eq } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const db = createDbClient();
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get("business_id");

    if (businessId) {
      const result = await db.select().from(services).where(eq(services.business_id, businessId));
      return NextResponse.json(result);
    }

    const result = await db.select().from(services);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const db = createDbClient();
    const body = await request.json();

    const [result] = await db.insert(services).values(body).returning();
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}
