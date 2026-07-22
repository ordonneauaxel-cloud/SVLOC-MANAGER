"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

function decimalOrZero(value: FormDataEntryValue | null) {
  const str = String(value ?? "").trim();
  if (!str) return new Prisma.Decimal(0);
  return new Prisma.Decimal(str);
}

function intOrDefault(value: FormDataEntryValue | null, fallback: number) {
  const str = String(value ?? "").trim();
  if (!str) return fallback;
  const parsed = parseInt(str, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

function buildClientData(formData: FormData) {
  return {
    company: String(formData.get("company") ?? "").trim(),
    contactName: String(formData.get("contactName") ?? "").trim() || null,
    phone: String(formData.get("phone") ?? "").trim() || null,
    email: String(formData.get("email") ?? "").trim() || null,
    address: String(formData.get("address") ?? "").trim() || null,
    postalCode: String(formData.get("postalCode") ?? "").trim() || null,
    city: String(formData.get("city") ?? "").trim() || null,
    siret: String(formData.get("siret") ?? "").trim() || null,
    vatNumber: String(formData.get("vatNumber") ?? "").trim() || null,
    defaultDiscount: decimalOrZero(formData.get("defaultDiscount")),
    paymentTermDays: intOrDefault(formData.get("paymentTermDays"), 30),
    active: formData.get("active") === "on",
  };
}

export async function createClient(formData: FormData) {
  const data = buildClientData(formData);

  if (!data.company) {
    return { error: "Le nom de la société est obligatoire." };
  }

  const client = await prisma.client.create({ data });
  revalidatePath("/clients");
  revalidatePath("/dashboard");
  redirect(`/clients/${client.id}`);
}

export async function updateClient(id: string, formData: FormData) {
  const data = buildClientData(formData);

  if (!data.company) {
    return { error: "Le nom de la société est obligatoire." };
  }

  await prisma.client.update({ where: { id }, data });
  revalidatePath("/clients");
  revalidatePath(`/clients/${id}`);
  revalidatePath("/dashboard");
  redirect(`/clients/${id}`);
}

export async function deleteClient(id: string) {
  await prisma.client.delete({ where: { id } });
  revalidatePath("/clients");
  revalidatePath("/dashboard");
  redirect("/clients");
}
