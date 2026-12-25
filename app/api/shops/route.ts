import { desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/auth";
import { badRequest, conflict } from "@/lib/errors";
import { handleError, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const city = url.searchParams.get("city")?.trim();
    const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 24), 1), 100);
    const where = city ? eq(schema.shops.city, city) : undefined;

    const items = await db
      .select({
        id: schema.shops.id,
        name: schema.shops.name,
        city: schema.shops.city,
        description: schema.shops.description,
        productCount: sql<number>`count(${schema.products.id})::int`,
      })
      .from(schema.shops)
      .leftJoin(schema.products, eq(schema.products.shopId, schema.shops.id))
      .where(where)
      .groupBy(schema.shops.id)
      .orderBy(desc(schema.shops.createdAt))
      .limit(limit);

    return json({ items });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    const b = await readJson<{ name?: unknown; city?: unknown; description?: unknown }>(req);
    const name = typeof b.name === "string" ? b.name.trim().slice(0, 80) : "";
    if (name.length < 2) throw badRequest("Nom de boutique trop court");

    const exists = await db.select({ id: schema.shops.id }).from(schema.shops).where(eq(schema.shops.name, name)).limit(1);
    if (exists.length) throw conflict("Une boutique porte déjà ce nom");

    const [item] = await db
      .insert(schema.shops)
      .values({
        name,
        ownerId: user.id,
        city: typeof b.city === "string" && b.city ? b.city.slice(0, 60) : user.city,
        description: typeof b.description === "string" ? b.description.slice(0, 1000) : null,
      })
      .returning();
    return json({ item }, 201);
  } catch (e) {
    return handleError(e);
  }
}
