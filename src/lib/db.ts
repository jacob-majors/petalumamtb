import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// Lazy singleton — created on first request, never at build time
let _db: ReturnType<typeof drizzle> | null = null;

export function getDb() {
  if (!_db) {
    const url = process.env.TURSO_DATABASE_URL;
    if (!url) throw new Error("TURSO_DATABASE_URL is not set");
    const client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
    _db = drizzle(client, { schema });
  }
  return _db;
}
