// server-actions/auth/requireAdmin.ts
import { db } from "@/db/db";
import { user } from "@/db/auth-schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/server-actions/auth/getCurrentUser";

export async function requireAdmin() {
  const currentUser = await getCurrentUser();
  console.log(
    "[requireAdmin] session user:",
    currentUser?.id,
    currentUser?.email,
  );

  if (!currentUser) redirect("/?login=true");

  const [dbUser] = await db
    .select()
    .from(user)
    .where(eq(user.id, currentUser.id))
    .limit(1);
  console.log("[requireAdmin] db user:", dbUser?.email, dbUser?.role);

  if (!dbUser || dbUser.role !== "ADMIN") redirect("/");

  return currentUser;
}
