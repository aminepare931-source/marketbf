import { eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { isAdmin, requireUser } from "@/lib/auth";
import { badRequest, forbidden, notFound } from "@/lib/errors";
import { handleError, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

const NEXT: Record<string, string[]> = {
  "En attente": ["Confirmée", "Annulée"],
  "Confirmée": ["Livrée", "Annulée"],
  "Livrée": [],
  "Annulée": [],
};

export async function GET(_req: Request, ctx: Ctx) {
  try {
    const user = await requireUser();
    const { id } = await ctx.params;
    const rows = await db.select().from(schema.orders).where(eq(schema.orders.id, id)).limit(1);
    if (!rows.length) throw notFound("Commande introuvable");
    if (rows[0].userId !== user.id && !isAdmin(user)) throw forbidden();
    return json({ item: rows[0] });
  } catch (e) {
    return handleError(e);
  }
}

export async function PATCH(req: Request, ctx: Ctx) {
  try {
    const user = await requireUser();
    const { id } = await ctx.params;

    const b = await readJson<{ status?: unknown }>(req);
    const next = typeof b.status === "string" ? b.status : "";

    const item = await db.transaction(async (tx) => {
      const rows = await tx.select().from(schema.orders).where(eq(schema.orders.id, id)).for("update").limit(1);
      const order = rows[0];
      if (!order) throw notFound("Commande introuvable");

      const own = order.userId === user.id;
      if (!own && !isAdmin(user)) throw forbidden();
      if (!NEXT[order.status]?.includes(next)) throw badRequest("Changement d'état impossible");
      // Un client ne peut qu'annuler sa commande ; confirmer ou livrer est réservé à l'administration.
      if (next !== "Annulée" && !isAdmin(user)) throw forbidden("Réservé à l'administration");

      if (next === "Annulée") {
        for (const it of order.items) {
          await tx
            .update(schema.products)
            .set({ stock: sql`${schema.products.stock} + ${it.qty}` })
            .where(eq(schema.products.id, it.productId));
        }
      }
      const [updated] = await tx.update(schema.orders).set({ status: next }).where(eq(schema.orders.id, id)).returning();
      return updated;
    });

    await db.insert(schema.notifications).values({ userId: item.userId, body: `Commande ${next.toLowerCase()}` });
    return json({ item });
  } catch (e) {
    return handleError(e);
  }
}
