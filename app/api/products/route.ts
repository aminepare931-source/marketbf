import { and, desc, eq, gte, lte, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { isAdmin, requireUser } from "@/lib/auth";
import { badRequest, forbidden, notFound } from "@/lib/errors";
import { normalizeMediaUrl } from "@/lib/storage";
import { handleError, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const q = url.searchParams.get("q")?.trim();
    const category = url.searchParams.get("category")?.trim();
    const city = url.searchParams.get("city")?.trim();
    const shopId = url.searchParams.get("shopId")?.trim();
    const min = Number(url.searchParams.get("min") || 0);
    const max = Number(url.searchParams.get("max") || 0);
    const sort = url.searchParams.get("sort");
    const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 24), 1), 100);
    const page = Math.max(Number(url.searchParams.get("page") || 1), 1);

    const where = [eq(schema.products.status, "active")];
    if (q) where.push(sql`(${schema.products.title} ILIKE ${"%" + q + "%"} OR ${schema.products.description} ILIKE ${"%" + q + "%"})`);
    if (category) where.push(eq(schema.products.category, category));
    if (city) where.push(eq(schema.products.city, city));
    if (shopId) where.push(eq(schema.products.shopId, shopId));
    if (min > 0) where.push(gte(schema.products.price, Math.round(min)));
    if (max > 0) where.push(lte(schema.products.price, Math.round(max)));

    const orderBy =
      sort === "price_asc" ? sql`${schema.products.price} asc`
      : sort === "price_desc" ? sql`${schema.products.price} desc`
      : desc(schema.products.createdAt);

    const [items, [{ count }]] = await Promise.all([
      db
        .select({
          id: schema.products.id,
          title: schema.products.title,
          description: schema.products.description,
          price: schema.products.price,
          category: schema.products.category,
          city: schema.products.city,
          stock: schema.products.stock,
          imageUrl: schema.products.imageUrl,
          videoUrl: schema.products.videoUrl,
          videoPosterUrl: schema.products.videoPosterUrl,
          createdAt: schema.products.createdAt,
          shopId: schema.shops.id,
          shopName: schema.shops.name,
        })
        .from(schema.products)
        .innerJoin(schema.shops, eq(schema.shops.id, schema.products.shopId))
        .where(and(...where))
        .orderBy(orderBy)
        .limit(limit)
        .offset((page - 1) * limit),
      db.select({ count: sql<number>`count(*)::int` }).from(schema.products).where(and(...where)),
    ]);

    return json({ items, total: count, page, limit });
  } catch (e) {
    return handleError(e);
  }
}

type CreateBody = {
  title?: unknown;
  description?: unknown;
  price?: unknown;
  category?: unknown;
  city?: unknown;
  stock?: unknown;
  imageUrl?: unknown;
  videoUrl?: unknown;
  videoPosterUrl?: unknown;
  shopId?: unknown;
};

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    const b = await readJson<CreateBody>(req);

    const title = typeof b.title === "string" ? b.title.trim() : "";
    const price = Number(b.price);
    if (title.length < 3) throw badRequest("Titre trop court");
    if (!Number.isFinite(price) || price <= 0 || price > 1_000_000_000) throw badRequest("Prix invalide");

    let shopId = typeof b.shopId === "string" ? b.shopId : "";
    if (!shopId) {
      const own = await db.select({ id: schema.shops.id }).from(schema.shops).where(eq(schema.shops.ownerId, user.id)).limit(1);
      if (!own.length) throw badRequest("Vous devez d'abord créer une boutique");
      shopId = own[0].id;
    } else {
      const rows = await db.select({ ownerId: schema.shops.ownerId }).from(schema.shops).where(eq(schema.shops.id, shopId)).limit(1);
      if (!rows.length) throw notFound("Boutique introuvable");
      if (rows[0].ownerId !== user.id && !isAdmin(user)) throw forbidden("Cette boutique ne vous appartient pas");
    }

    let imageUrl: string | null = null;
    if (typeof b.imageUrl === "string" && b.imageUrl) {
      if (!/^(\/api\/uploads\/|https:\/\/)/.test(b.imageUrl)) throw badRequest("URL d'image invalide (utilisez /api/uploads)");
      imageUrl = b.imageUrl.slice(0, 500);
    }

    let videoUrl: string | null = null;
    let videoPosterUrl: string | null = null;
    if (typeof b.videoUrl === "string" && b.videoUrl) {
      if (!/^(\/api\/uploads\/|https:\/\/)/.test(b.videoUrl)) throw badRequest("URL vidéo invalide (utilisez /api/uploads)");
      videoUrl = normalizeMediaUrl(b.videoUrl, 500);
    }
    if (typeof b.videoPosterUrl === "string" && b.videoPosterUrl) {
      if (!/^(\/api\/uploads\/|https:\/\/)/.test(b.videoPosterUrl)) throw badRequest("URL vidéo de couverture invalide (utilisez /api/uploads)");
      videoPosterUrl = normalizeMediaUrl(b.videoPosterUrl, 500);
    }

    const [item] = await db
      .insert(schema.products)
      .values({
        shopId,
        title,
        description: typeof b.description === "string" ? b.description.slice(0, 4000) : "",
        price: Math.round(price),
        category: typeof b.category === "string" && b.category ? b.category.slice(0, 60) : "divers",
        city: typeof b.city === "string" && b.city ? b.city.slice(0, 60) : user.city,
        stock: Math.max(0, Math.min(9999, Math.round(Number(b.stock) || 1))),
        imageUrl,
        videoUrl,
        videoPosterUrl,
      })
      .returning();

    return json({ item }, 201);
  } catch (e) {
    return handleError(e);
  }
}
