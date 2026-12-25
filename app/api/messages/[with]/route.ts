import { and, desc, eq, or, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/auth";
import { badRequest, forbidden, notFound } from "@/lib/errors";
import { handleError, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ with: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  try {
    const user = await requireUser();
    const { with: other } = await ctx.params;
    const otherUser = await db.select({ id: schema.users.id, name: schema.users.name }).from(schema.users).where(eq(schema.users.id, other)).limit(1);
    if (!otherUser.length) throw notFound("Utilisateur introuvable");

    const where = or(
      and(eq(schema.messages.fromUserId, user.id), eq(schema.messages.toUserId, other)),
      and(eq(schema.messages.fromUserId, other), eq(schema.messages.toUserId, user.id)),
    );
    const items = await db.select().from(schema.messages).where(where).orderBy(schema.messages.createdAt).limit(200);

    // Les messages reçus deviennent "lus".
    await db
      .update(schema.messages)
      .set({ readAt: new Date() })
      .where(and(eq(schema.messages.fromUserId, other), eq(schema.messages.toUserId, user.id), sql`${schema.messages.readAt} is null`));

    return json({ other: otherUser[0], items });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request, ctx: Ctx) {
  try {
    const user = await requireUser();
    const { with: other } = await ctx.params;
    if (other === user.id) throw badRequest("Impossible de s'écrire à soi-même");
    const otherUser = await db.select({ id: schema.users.id }).from(schema.users).where(eq(schema.users.id, other)).limit(1);
    if (!otherUser.length) throw notFound("Utilisateur introuvable");

    const b = await readJson<{ body?: unknown }>(req);
    const body = typeof b.body === "string" ? b.body.trim() : "";
    if (!body) throw badRequest("Message vide");
    if (body.length > 4000) throw badRequest("Message trop long");

    const [item] = await db.insert(schema.messages).values({ fromUserId: user.id, toUserId: other, body }).returning();
    await db.insert(schema.notifications).values({ userId: other, body: `Nouveau message de ${user.name}` });
    return json({ item }, 201);
  } catch (e) {
    return handleError(e);
  }
}
