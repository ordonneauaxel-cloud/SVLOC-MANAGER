import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, History, FileText, Receipt } from "lucide-react";
import { prisma } from "@/lib/prisma";
import DeleteClientRowButton from "../DeleteClientRowButton";

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const client = await prisma.client.findUnique({ where: { id: params.id } });

  if (!client) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-ink">{client.company}</h1>
            <span
              className={
                client.active
                  ? "inline-flex items-center rounded-full bg-status-available/10 px-2.5 py-1 text-xs font-semibold text-status-available"
                  : "inline-flex items-center rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600"
              }
            >
              {client.active ? "Actif" : "Inactif"}
            </span>
          </div>
          {client.contactName && <p className="text-sm text-gray-500">{client.contactName}</p>}
        </div>
        <div className="flex gap-2">
          <Link href={`/clients/${client.id}/edit`} className="btn-secondary">
            <Pencil size={16} />
            Modifier
          </Link>
          <DeleteClientRowButton id={client.id} company={client.company} />
        </div>
      </div>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Société
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
          <Field label="Société" value={client.company} />
          <Field label="Contact principal" value={client.contactName || "—"} />
          <Field label="SIRET" value={client.siret || "—"} />
          <Field label="TVA intracom" value={client.vatNumber || "—"} />
        </dl>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Coordonnées
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
          <Field label="Téléphone" value={client.phone || "—"} />
          <Field label="Email" value={client.email || "—"} />
          <Field label="Adresse" value={client.address || "—"} />
          <Field label="Code postal" value={client.postalCode || "—"} />
          <Field label="Ville" value={client.city || "—"} />
        </dl>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Conditions commerciales
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
          <Field label="Remise par défaut" value={`${client.defaultDiscount.toString()} %`} />
          <Field label="Délai de paiement" value={`${client.paymentTermDays} jours`} />
        </dl>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ComingSoonCard icon={History} title="Historique" />
        <ComingSoonCard icon={FileText} title="Devis" />
        <ComingSoonCard icon={Receipt} title="Factures" />
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase text-gray-400">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}

function ComingSoonCard({ icon: Icon, title }: { icon: typeof FileText; title: string }) {
  return (
    <div className="card flex flex-col items-start gap-2 p-6 text-gray-400">
      <Icon size={20} />
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="text-xs">Module à venir</p>
    </div>
  );
}
