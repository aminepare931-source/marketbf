import { currentUser, destroySession } from "@/lib/auth";
import { handleError, json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return json({ user: await currentUser() });
  } catch (e) {
    return handleError(e);
  }
}
