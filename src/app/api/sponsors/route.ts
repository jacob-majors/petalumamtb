export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { sponsors } from "@/lib/schema";
import { asc, desc } from "drizzle-orm";

export async function GET() {
  try {
    const data = await getDb().select().from(sponsors).orderBy(desc(sponsors.year), asc(sponsors.order));
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 });
  }
}
