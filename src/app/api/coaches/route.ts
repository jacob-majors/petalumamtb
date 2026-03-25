export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { coaches } from "@/lib/schema";
import { asc } from "drizzle-orm";

export async function GET() {
  try {
    const data = await getDb().select().from(coaches).orderBy(asc(coaches.order));
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 });
  }
}
