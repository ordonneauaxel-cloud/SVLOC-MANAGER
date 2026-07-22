"use server";

import { redirect } from "next/navigation";
import { verifyCredentials, createSession } from "@/lib/auth";

export async function loginAction(
  _prevState: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string } | undefined> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return { error: "Merci de renseigner l'utilisateur et le mot de passe." };
  }

  const user = await verifyCredentials(username, password);
  if (!user) {
    return { error: "Identifiants incorrects." };
  }

  await createSession({ userId: user.id, username: user.username });
  redirect("/dashboard");
}
