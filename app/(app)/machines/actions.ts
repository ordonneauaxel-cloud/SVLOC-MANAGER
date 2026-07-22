"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma, MachineCategory, MachineStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

function decimalOrZero(value: FormDataEntryValue | null) {
  const str = String(value ?? "").trim();
  if (!str) return new Prisma.Decimal(0);
  return new Prisma.Decimal(str);
}

function intOrNull(value: FormDataEntryValue | null) {
  const str = String(value ?? "").trim();
  if (!str) return null;
  const parsed = parseInt(str, 10);
  return Number.isNaN(parsed) ? null : parsed;
}

function dateOrNull(value: FormDataEntryValue | null) {
  const str = String(value ?? "").trim();
  if (!str) return null;
  const date = new Date(str);
  return Number.isNaN(date.getTime()) ? null : date;
}

function buildMachineData(formData: FormData) {
  return {
    code: String(formData.get("code") ?? "").trim(),
    category: String(formData.get("category")) as MachineCategory,
    status: String(formData.get("status")) as MachineStatus,
    brand: String(formData.get("brand") ?? "").trim(),
    model: String(formData.get("model") ?? "").trim(),
    serialNumber: String(formData.get("serialNumber") ?? "").trim() || null,
    plate: String(formData.get("plate") ?? "").trim() || null,
    year: intOrNull(formData.get("year")),
    hours: intOrNull(formData.get("hours")) ?? 0,
    purchasePrice: decimalOrZero(formData.get("purchasePrice")),
    dailyRate: decimalOrZero(formData.get("dailyRate")),
    weeklyRate: decimalOrZero(formData.get("weeklyRate")),
    monthlyRate: decimalOrZero(formData.get("monthlyRate")),
    nextVgp: dateOrNull(formData.get("nextVgp")),
    nextMaintenance: dateOrNull(formData.get("nextMaintenance")),
    active: formData.get("active") === "on",
  };
}

export async function createMachine(formData: FormData) {
  const data = buildMachineData(formData);

  if (!data.code || !data.brand || !data.model) {
    return { error: "Le code, la marque et le modèle sont obligatoires." };
  }

  const existing = await prisma.machine.findUnique({ where: { code: data.code } });
  if (existing) {
    return { error: `Le code "${data.code}" est déjà utilisé par une autre machine.` };
  }

  const machine = await prisma.machine.create({ data });
  revalidatePath("/machines");
  revalidatePath("/dashboard");
  redirect(`/machines/${machine.id}`);
}

export async function updateMachine(id: string, formData: FormData) {
  const data = buildMachineData(formData);

  if (!data.code || !data.brand || !data.model) {
    return { error: "Le code, la marque et le modèle sont obligatoires." };
  }

  const existing = await prisma.machine.findUnique({ where: { code: data.code } });
  if (existing && existing.id !== id) {
    return { error: `Le code "${data.code}" est déjà utilisé par une autre machine.` };
  }

  await prisma.machine.update({ where: { id }, data });
  revalidatePath("/machines");
  revalidatePath(`/machines/${id}`);
  revalidatePath("/dashboard");
  redirect(`/machines/${id}`);
}

export async function deleteMachine(id: string) {
  await prisma.machine.delete({ where: { id } });
  revalidatePath("/machines");
  revalidatePath("/dashboard");
  redirect("/machines");
}
