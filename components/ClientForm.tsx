"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export type ClientFormValues = {
  id?: string;
  company: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
  postalCode: string;
  city: string;
  siret: string;
  vatNumber: string;
  defaultDiscount: string;
  paymentTermDays: string;
  active: boolean;
};

const EMPTY_VALUES: ClientFormValues = {
  company: "",
  contactName: "",
  phone: "",
  email: "",
  address: "",
  postalCode: "",
  city: "",
  siret: "",
  vatNumber: "",
  defaultDiscount: "0",
  paymentTermDays: "30",
  active: true,
};

export default function ClientForm({
  initialValues,
  action,
  submitLabel = "Enregistrer",
}: {
  initialValues?: Partial<ClientFormValues>;
  action: (formData: FormData) => Promise<{ error?: string } | void>;
  submitLabel?: string;
}) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const values: ClientFormValues = { ...EMPTY_VALUES, ...initialValues };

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
          Société
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="company">
              Société *
            </label>
            <input
              id="company"
              name="company"
              required
              defaultValue={values.company}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="contactName">
              Contact principal
            </label>
            <input
              id="contactName"
              name="contactName"
              defaultValue={values.contactName}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="siret">
              SIRET
            </label>
            <input
              id="siret"
              name="siret"
              defaultValue={values.siret}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="vatNumber">
              TVA intracom
            </label>
            <input
              id="vatNumber"
              name="vatNumber"
              defaultValue={values.vatNumber}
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
              Client actif
            </label>
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Coordonnées
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="label" htmlFor="phone">
              Téléphone
            </label>
            <input
              id="phone"
              name="phone"
              defaultValue={values.phone}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              defaultValue={values.email}
              className="input"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="label" htmlFor="address">
              Adresse
            </label>
            <input
              id="address"
              name="address"
              defaultValue={values.address}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="postalCode">
              Code postal
            </label>
            <input
              id="postalCode"
              name="postalCode"
              defaultValue={values.postalCode}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="city">
              Ville
            </label>
            <input
              id="city"
              name="city"
              defaultValue={values.city}
              className="input"
            />
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Conditions commerciales
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="defaultDiscount">
              Remise par défaut (%)
            </label>
            <input
              id="defaultDiscount"
              name="defaultDiscount"
              type="number"
              step="0.01"
              defaultValue={values.defaultDiscount}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="paymentTermDays">
              Délai de paiement (jours)
            </label>
            <input
              id="paymentTermDays"
              name="paymentTermDays"
              type="number"
              defaultValue={values.paymentTermDays}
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
