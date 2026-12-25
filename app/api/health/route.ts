import { handleError, json } from "@/lib/http";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const t0 = Date.now();
    await db.execute(sql`select 1`);
    return json({ ok: true, db: "up", ms: Date.now() - t0 });
  } catch (e) {
    return handleError(e);
  }
}
