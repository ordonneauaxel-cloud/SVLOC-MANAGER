import { Truck, CheckCircle2, Wrench, Users, FileText, Receipt, TrendingUp } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";

export default async function DashboardPage() {
  const [totalMachines, availableMachines, rentedMachines, workshopMachines, totalClients, recentMachines] =
    await Promise.all([
      prisma.machine.count(),
      prisma.machine.count({ where: { status: "DISPONIBLE" } }),
      prisma.machine.count({ where: { status: "LOUEE" } }),
      prisma.machine.count({ where: { status: "ATELIER" } }),
      prisma.client.count(),
      prisma.machine.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  // Valeurs fictives en attendant les modules Devis / Factures / Rentabilité
  const pendingInvoices = 3;
  const pendingQuotes = 5;
  const monthlyRevenue = 18450;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Tableau de bord</h1>
        <p className="text-sm text-gray-500">
          Vue d&apos;ensemble de l&apos;activité SV LOC
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Machines au parc" value={totalMachines} icon={Truck} accent="default" />
        <StatCard label="Machines disponibles" value={availableMachines} icon={CheckCircle2} accent="green" />
        <StatCard label="Machines louées" value={rentedMachines} icon={Truck} accent="blue" />
        <StatCard label="Machines en atelier" value={workshopMachines} icon={Wrench} accent="red" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Clients actifs" value={totalClients} icon={Users} accent="orange" />
        <StatCard
          label="Factures à valider"
          value={pendingInvoices}
          icon={Receipt}
          accent="default"
          hint="Donnée provisoire"
        />
        <StatCard
          label="Devis en attente"
          value={pendingQuotes}
          icon={FileText}
          accent="default"
          hint="Donnée provisoire"
        />
        <StatCard
          label="CA du mois"
          value={formatCurrency(monthlyRevenue)}
          icon={TrendingUp}
          accent="default"
          hint="Donnée provisoire"
        />
      </div>

      <div className="card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Dernières machines ajoutées
          </h2>
          <Link href="/machines" className="text-sm font-medium text-orange hover:underline">
            Voir le parc matériel
          </Link>
        </div>
        {recentMachines.length === 0 ? (
          <p className="text-sm text-gray-500">Aucune machine enregistrée pour le moment.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-xs uppercase text-gray-400">
                <th className="pb-2 pr-4">Code</th>
                <th className="pb-2 pr-4">Marque / Modèle</th>
                <th className="pb-2 pr-4">Statut</th>
              </tr>
            </thead>
            <tbody>
              {recentMachines.map((machine) => (
                <tr key={machine.id} className="border-b border-gray-100 last:border-0">
                  <td className="py-2 pr-4 font-medium">
                    <Link href={`/machines/${machine.id}`} className="hover:text-orange">
                      {machine.code}
                    </Link>
                  </td>
                  <td className="py-2 pr-4 text-gray-600">
                    {machine.brand} {machine.model}
                  </td>
                  <td className="py-2 pr-4">
                    <StatusBadge status={machine.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
