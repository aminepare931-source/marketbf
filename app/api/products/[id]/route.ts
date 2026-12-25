import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { isAdmin, requireUser } from "@/lib/auth";
import { badRequest, forbidden, notFound } from "@/lib/errors";
import { normalizeMediaUrl } from "@/lib/storage";import { handleError, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  try {
    const { id } = await ctx.params;
    const rows = await db
      .select({
        item: schema.products,
        shopId: schema.shops.id,
        shopName: schema.shops.name,
        shopCity: schema.shops.city,
        shopDescription: schema.shops.description,
      })
      .from(schema.products)
      .innerJoin(schema.shops, eq(schema.shops.id, schema.products.shopId))
      .where(eq(schema.products.id, id))
      .limit(1);
    if (!rows.length) throw notFound("Produit introuvable");
    const { shopId, shopName, shopCity, shopDescription, item } = rows[0];
    return json({ item, shop: { id: shopId, name: shopName, city: shopCity, description: shopDescription } });
  } catch (e) {
    return handleError(e);
  }
}

async function ownedProduct(id: string, userId: string, admin: boolean) {
  const rows = await db
    .select({ ownerId: schema.shops.ownerId })
    .from(schema.products)
    .innerJoin(schema.shops, eq(schema.shops.id, schema.products.shopId))
    .where(eq(schema.products.id, id))
    .limit(1);
  if (!rows.length) throw notFound("Produit introuvable");
  if (rows[0].ownerId !== userId && !admin) throw forbidden("Ce produit ne vous appartient pas");
}

export async function PATCH(req: Request, ctx: Ctx) {
  try {
    const user = await requireUser();
    const { id } = await ctx.params;
    await ownedProduct(id, user.id, isAdmin(user));

    const b = await readJson<Record<string, unknown>>(req);
    const patch: Record<string, unknown> = {};
    if (typeof b.title === "string" && b.title.trim().length >= 3) patch.title = b.title.trim();
    if (typeof b.description === "string") patch.description = b.description.slice(0, 4000);
    if (b.price !== undefined) {
      const p = Number(b.price);
      if (!Number.isFinite(p) || p <= 0) throw badRequest("Prix invalide");
      patch.price = Math.round(p);
    }
    if (b.stock !== undefined) patch.stock = Math.max(0, Math.min(9999, Math.round(Number(b.stock) || 0)));
    if (typeof b.category === "string") patch.category = b.category.slice(0, 60);
    if (typeof b.city === "string") patch.city = b.city.slice(0, 60);
    if (typeof b.imageUrl === "string") {
      if (!/^(\/api\/uploads\/|https:\/\/)/.test(b.imageUrl)) throw badRequest("URL d'image invalide");
      patch.imageUrl = b.imageUrl.slice(0, 500);
    }
    // Vidéo : une seule par produit. Une nouvelle URL remplace l'ancienne,
    // et `null` retire la vidéo (ainsi que sa couverture).
    if (b.videoUrl === null) {
      patch.videoUrl = null;
      patch.videoPosterUrl = null;
    } else if (typeof b.videoUrl === "string") {
      if (!/^(\/api\/uploads\/|https:\/\/)/.test(b.videoUrl)) throw badRequest("URL vidéo invalide");
      patch.videoUrl = normalizeMediaUrl(b.videoUrl, 500);
      if (b.videoPosterUrl !== undefined) {
        if (b.videoPosterUrl === null) patch.videoPosterUrl = null;
        else if (typeof b.videoPosterUrl === "string" && b.videoPosterUrl) {
          if (!/^(\/api\/uploads\/|https:\/\/)/.test(b.videoPosterUrl)) throw badRequest("URL de couverture invalide");
          patch.videoPosterUrl = normalizeMediaUrl(b.videoPosterUrl, 500);
        }
      }
    } else if (typeof b.videoPosterUrl === "string") {
      if (!/^(\/api\/uploads\/|https:\/\/)/.test(b.videoPosterUrl)) throw badRequest("URL de couverture invalide");
      patch.videoPosterUrl = normalizeMediaUrl(b.videoPosterUrl, 500);
    }
    if (b.status === "active" || b.status === "hidden") patch.status = b.status;
    if (!Object.keys(patch).length) throw badRequest("Aucun champ à modifier");

    const [item] = await db.update(schema.products).set(patch).where(eq(schema.products.id, id)).returning();
    return json({ item });
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    const user = await requireUser();
    const { id } = await ctx.params;
    await ownedProduct(id, user.id, isAdmin(user));
    await db.delete(schema.products).where(eq(schema.products.id, id));
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
