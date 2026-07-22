import type { MachineCategory, MachineStatus } from "@prisma/client";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(value: number | string) {
  const num = typeof value === "string" ? parseFloat(value) : value;
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(num);
}

export function formatDate(date: Date | string | null | undefined) {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

export function dateToInputValue(date: Date | string | null | undefined) {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toISOString().slice(0, 10);
}

export const MACHINE_STATUS_LABELS: Record<MachineStatus, string> = {
  DISPONIBLE: "Disponible",
  RESERVEE: "Réservée",
  LOUEE: "Louée",
  ATELIER: "Atelier",
};

export const MACHINE_CATEGORY_LABELS: Record<MachineCategory, string> = {
  TELESCOPIQUE: "Télescopique",
  MINI_PELLE: "Mini-pelle",
  PELLE: "Pelle",
  CHARGEUSE: "Chargeuse",
  DUMPER: "Dumper",
  COMPACTEUR: "Compacteur",
  NACELLE: "Nacelle",
  CAMION_BENNE: "Camion benne",
  CAMION_NACELLE: "Camion nacelle",
  COMPRESSEUR: "Compresseur",
  SSV: "SSV",
  QUAD: "Quad",
  TONDEUSE_AUTOPORTEE: "Tondeuse autoportée",
  TONDEUSE_DEBROUSSAILLEUSE: "Tondeuse débroussailleuse",
  PETIT_MATERIEL: "Petit matériel",
  ACCESSOIRE: "Accessoire",
};

export const MACHINE_STATUS_OPTIONS = Object.entries(
  MACHINE_STATUS_LABELS
).map(([value, label]) => ({ value: value as MachineStatus, label }));

export const MACHINE_CATEGORY_OPTIONS = Object.entries(
  MACHINE_CATEGORY_LABELS
).map(([value, label]) => ({ value: value as MachineCategory, label }));
