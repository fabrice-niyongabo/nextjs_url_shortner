import { Session } from "next-auth";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { UserRole } from "@/prisma/generated/prisma/enums";

export const protectedSession = async (): Promise<Session> => {
  const session = await auth();
  if (!session) return redirect("/login");

  return session;
};

export const protectedUserSession = async (): Promise<Session> => {
  const session = await auth();
  if (!session) return redirect("/login");

  if (session.user.role !== UserRole.USER) return redirect("/dashboard");

  return session;
};

export const protectedAdminSession = async (): Promise<Session> => {
  const session = await auth();
  if (!session) return redirect("/login");

  if (session.user.role !== UserRole.ADMIN) return redirect("/dashboard");

  return session;
};
