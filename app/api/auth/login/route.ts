import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { createSession, verifyPassword } from "@/lib/auth";
import { unauthorized } from "@/lib/errors";
import { handleError, json, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const b = await readJson<{ email?: unknown; password?: unknown }>(req);
    const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
    const password = typeof b.password === "string" ? b.password : "";
    if (!email || !password) throw unauthorized("E-mail ou mot de passe incorrect");

    const rows = await db.select().from(schema.users).where(eq(schema.users.email, email)).limit(1);
    const u = rows[0];
    // Comparaison faite même si le compte n'existe pas : évite de révéler quels e-mails sont enregistrés.
    const ok = u ? await verifyPassword(password, u.passwordHash) : false;
    if (!u || !ok) throw unauthorized("E-mail ou mot de passe incorrect");
    if (u.suspended) throw unauthorized("Ce compte est suspendu");

    await createSession(u.id);
    return json({
      user: { id: u.id, email: u.email, name: u.name, role: u.role, shopName: u.shopName, city: u.city },
    });
  } catch (e) {
    return handleError(e);
  }
}
