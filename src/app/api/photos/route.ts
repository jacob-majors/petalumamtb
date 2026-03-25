export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { photos } from "@/lib/schema";
import { asc } from "drizzle-orm";

export async function GET() {
  try {
    const data = await getDb().select().from(photos).orderBy(asc(photos.order));
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 });
  }
}
