"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import {
  MACHINE_CATEGORY_OPTIONS,
  MACHINE_STATUS_OPTIONS,
  dateToInputValue,
} from "@/lib/utils";

export type MachineFormValues = {
  id?: string;
  code: string;
  category: string;
  brand: string;
  model: string;
  serialNumber: string;
  plate: string;
  year: string;
  hours: string;
  status: string;
  purchasePrice: string;
  dailyRate: string;
  weeklyRate: string;
  monthlyRate: string;
  nextVgp: string;
  nextMaintenance: string;
  active: boolean;
};

const EMPTY_VALUES: MachineFormValues = {
  code: "",
  category: MACHINE_CATEGORY_OPTIONS[0].value,
  brand: "",
  model: "",
  serialNumber: "",
  plate: "",
  year: "",
  hours: "0",
  status: MACHINE_STATUS_OPTIONS[0].value,
  purchasePrice: "0",
  dailyRate: "0",
  weeklyRate: "0",
  monthlyRate: "0",
  nextVgp: "",
  nextMaintenance: "",
  active: true,
};

export default function MachineForm({
  initialValues,
  action,
  submitLabel = "Enregistrer",
}: {
  initialValues?: Partial<Omit<MachineFormValues, "nextVgp" | "nextMaintenance">> & {
    nextVgp?: Date | string | null;
    nextMaintenance?: Date | string | null;
  };
  action: (formData: FormData) => Promise<{ error?: string } | void>;
  submitLabel?: string;
}) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const values: MachineFormValues = {
    ...EMPTY_VALUES,
    ...initialValues,
    nextVgp: dateToInputValue(initialValues?.nextVgp ?? null),
    nextMaintenance: dateToInputValue(initialValues?.nextMaintenance ?? null),
  } as MachineFormValues;

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setError(null);
    const result = await action(formData);
    if (result?.error) {
      setError(result.error);
      setIsSubmitting(false);
      return;
    }
    router.refresh();
  }

  return (
    <form action={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Informations générales
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="label" htmlFor="code">
              Code interne *
            </label>
            <input
              id="code"
              name="code"
              required
              defaultValue={values.code}
              className="input"
              placeholder="TEL-001"
            />
          </div>
          <div>
            <label className="label" htmlFor="category">
              Catégorie *
            </label>
            <select
              id="category"
              name="category"
              required
              defaultValue={values.category}
              className="input"
            >
              {MACHINE_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="status">
              Statut *
            </label>
            <select
              id="status"
              name="status"
              required
              defaultValue={values.status}
              className="input"
            >
              {MACHINE_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="brand">
              Marque *
            </label>
            <input
              id="brand"
              name="brand"
              required
              defaultValue={values.brand}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="model">
              Modèle *
            </label>
            <input
              id="model"
              name="model"
              required
              defaultValue={values.model}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="serialNumber">
              Numéro de série
            </label>
            <input
              id="serialNumber"
              name="serialNumber"
              defaultValue={values.serialNumber}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="plate">
              Immatriculation
            </label>
            <input
              id="plate"
              name="plate"
              defaultValue={values.plate}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="year">
              Année
            </label>
            <input
              id="year"
              name="year"
              type="number"
              defaultValue={values.year}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="hours">
              Heures compteur
            </label>
            <input
              id="hours"
              name="hours"
              type="number"
              defaultValue={values.hours}
              className="input"
            />
          </div>
          <div className="flex items-center gap-2 pt-6">
            <input
              id="active"
              name="active"
              type="checkbox"
              defaultChecked={values.active}
              className="h-4 w-4 rounded border-gray-300 text-orange focus:ring-orange"
            />
            <label htmlFor="active" className="text-sm text-ink">
              Machine active
            </label>
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Tarifs
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="label" htmlFor="purchasePrice">
              Prix d&apos;achat HT (€)
            </label>
            <input
              id="purchasePrice"
              name="purchasePrice"
              type="number"
              step="0.01"
              defaultValue={values.purchasePrice}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="dailyRate">
              Tarif jour HT (€)
            </label>
            <input
              id="dailyRate"
              name="dailyRate"
              type="number"
              step="0.01"
              defaultValue={values.dailyRate}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="weeklyRate">
              Tarif semaine HT (€)
            </label>
            <input
              id="weeklyRate"
              name="weeklyRate"
              type="number"
              step="0.01"
              defaultValue={values.weeklyRate}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="monthlyRate">
              Tarif mois HT (€)
            </label>
            <input
              id="monthlyRate"
              name="monthlyRate"
              type="number"
              step="0.01"
              defaultValue={values.monthlyRate}
              className="input"
            />
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Entretien
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="nextVgp">
              Prochaine VGP
            </label>
            <input
              id="nextVgp"
              name="nextVgp"
              type="date"
              defaultValue={values.nextVgp}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="nextMaintenance">
              Prochain entretien
            </label>
            <input
              id="nextMaintenance"
              name="nextMaintenance"
              type="date"
              defaultValue={values.nextMaintenance}
              className="input"
            />
          </div>
        </div>
      </section>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-secondary"
        >
          Annuler
        </button>
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting && <Loader2 size={16} className="animate-spin" />}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
