import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, FileText, Landmark, TrendingUp } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate, MACHINE_CATEGORY_LABELS } from "@/lib/utils";
import StatusBadge from "@/components/StatusBadge";
import DeleteMachineRowButton from "../DeleteMachineRowButton";

export default async function MachineDetailPage({ params }: { params: { id: string } }) {
  const machine = await prisma.machine.findUnique({ where: { id: params.id } });

  if (!machine) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-ink">{machine.code}</h1>
            <StatusBadge status={machine.status} />
            {!machine.active && (
              <span className="rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600">
                Inactive
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">
            {machine.brand} {machine.model} — {MACHINE_CATEGORY_LABELS[machine.category]}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/machines/${machine.id}/edit`} className="btn-secondary">
            <Pencil size={16} />
            Modifier
          </Link>
          <DeleteMachineRowButton id={machine.id} code={machine.code} />
        </div>
      </div>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Informations générales
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
          <Field label="Code interne" value={machine.code} />
          <Field label="Catégorie" value={MACHINE_CATEGORY_LABELS[machine.category]} />
          <Field label="Statut" value={<StatusBadge status={machine.status} />} />
          <Field label="Marque" value={machine.brand} />
          <Field label="Modèle" value={machine.model} />
          <Field label="Numéro de série" value={machine.serialNumber || "—"} />
          <Field label="Immatriculation" value={machine.plate || "—"} />
          <Field label="Année" value={machine.year?.toString() || "—"} />
          <Field label="Heures compteur" value={`${machine.hours} h`} />
        </dl>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Tarifs
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-4">
          <Field label="Prix d'achat HT" value={formatCurrency(machine.purchasePrice.toString())} />
          <Field label="Tarif jour HT" value={formatCurrency(machine.dailyRate.toString())} />
          <Field label="Tarif semaine HT" value={formatCurrency(machine.weeklyRate.toString())} />
          <Field label="Tarif mois HT" value={formatCurrency(machine.monthlyRate.toString())} />
        </dl>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Entretien
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
          <Field label="Prochaine VGP" value={formatDate(machine.nextVgp)} />
          <Field label="Prochain entretien" value={formatDate(machine.nextMaintenance)} />
        </dl>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ComingSoonCard icon={FileText} title="Documents" />
        <ComingSoonCard icon={Landmark} title="Financement" />
        <ComingSoonCard icon={TrendingUp} title="Rentabilité" />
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
