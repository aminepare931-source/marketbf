import { desc, eq, inArray, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { isAdmin, requireUser } from "@/lib/auth";
import { badRequest, notFound } from "@/lib/errors";
import { handleError, json, readJson } from "@/lib/http";
import type { OrderItem } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const user = await requireUser();
    const url = new URL(req.url);
    const all = url.searchParams.get("all") === "1" && isAdmin(user);
    const items = await db
      .select()
      .from(schema.orders)
      .where(all ? undefined : eq(schema.orders.userId, user.id))
      .orderBy(desc(schema.orders.createdAt))
      .limit(100);
    return json({ items });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    const b = await readJson<{ items?: unknown }>(req);
    if (!Array.isArray(b.items) || b.items.length === 0) throw badRequest("Panier vide");
    if (b.items.length > 50) throw badRequest("Trop d'articles dans une commande");

    const wanted = new Map<string, number>();
    for (const raw of b.items) {
      const it = raw as { productId?: unknown; qty?: unknown };
      const id = typeof it.productId === "string" ? it.productId : "";
      const qty = Math.max(1, Math.min(99, Math.round(Number(it.qty) || 0)));
      if (!id) throw badRequest("Article invalide");
      wanted.set(id, (wanted.get(id) || 0) + qty);
    }

    const order = await db.transaction(async (tx) => {
      // Verrouillage des lignes produit : deux commandes simultanées ne peuvent pas survendre le stock.
      const rows = await tx
        .select({ id: schema.products.id, title: schema.products.title, price: schema.products.price, status: schema.products.status, stock: schema.products.stock })
        .from(schema.products)
        .where(inArray(schema.products.id, [...wanted.keys()]))
        .for("update");

      if (rows.length !== wanted.size) throw notFound("Un produit du panier n'existe plus");

      const items: OrderItem[] = [];
      for (const p of rows) {
        const qty = wanted.get(p.id)!;
        if (p.status !== "active") throw badRequest(`« ${p.title} » n'est plus en vente`);
        if (qty > p.stock) throw badRequest(`Stock insuffisant pour « ${p.title} » (${p.stock} restant)`);
        items.push({ productId: p.id, title: p.title, price: p.price, qty });
      }

      for (const it of items) {
        await tx
          .update(schema.products)
          .set({ stock: sql`${schema.products.stock} - ${it.qty}` })
          .where(eq(schema.products.id, it.productId));
      }

      const total = items.reduce((s, it) => s + it.price * it.qty, 0);
      const [created] = await tx
        .insert(schema.orders)
        .values({ userId: user.id, total, items, status: "En attente" })
        .returning();
      return created;
    });

    const count = order.items.length;
    await db.insert(schema.notifications).values({
      userId: user.id,
      body: `Commande enregistrée (${count} article${count > 1 ? "s" : ""}, ${order.total} F CFA)`,
    });
    return json({ item: order }, 201);
  } catch (e) {
    return handleError(e);
  }
}
