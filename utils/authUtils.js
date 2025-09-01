import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";

export async function ensureAuthenticated() {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    throw new Error("UNAUTHORIZED");
  }
  return { studentId: parseInt(session.user.id), isAuthorized: true };
}
