import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Prisma, MachineCategory, MachineStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatCurrency, MACHINE_CATEGORY_LABELS } from "@/lib/utils";
import StatusBadge from "@/components/StatusBadge";
import MachineFilters from "./MachineFilters";
import DeleteMachineRowButton from "./DeleteMachineRowButton";

export default async function MachinesPage({
  searchParams,
}: {
  searchParams: { q?: string; status?: string; category?: string };
}) {
  const { q, status, category } = searchParams;

  const where: Prisma.MachineWhereInput = {
    ...(status ? { status: status as MachineStatus } : {}),
    ...(category ? { category: category as MachineCategory } : {}),
    ...(q
      ? {
          OR: [
            { code: { contains: q, mode: "insensitive" } },
            { brand: { contains: q, mode: "insensitive" } },
            { model: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const machines = await prisma.machine.findMany({
    where,
    orderBy: { code: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Parc matériel</h1>
          <p className="text-sm text-gray-500">
            {machines.length} machine{machines.length > 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/machines/new" className="btn-primary">
          <Plus size={16} />
          Ajouter une machine
        </Link>
      </div>

      <div className="card p-4">
        <Suspense fallback={<div className="h-10" />}>
          <MachineFilters />
        </Suspense>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-surface text-xs uppercase text-gray-400">
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Catégorie</th>
              <th className="px-4 py-3">Marque / Modèle</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Tarif jour</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {machines.map((machine) => (
              <tr key={machine.id} className="border-b border-gray-100 last:border-0 hover:bg-surface/60">
                <td className="px-4 py-3 font-medium">
                  <Link href={`/machines/${machine.id}`} className="hover:text-orange">
                    {machine.code}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {MACHINE_CATEGORY_LABELS[machine.category]}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {machine.brand} {machine.model}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={machine.status} />
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {formatCurrency(machine.dailyRate.toString())}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/machines/${machine.id}/edit`}
                      className="rounded-md px-3 py-1.5 text-sm font-medium text-ink hover:bg-gray-100"
                    >
                      Modifier
                    </Link>
                    <DeleteMachineRowButton id={machine.id} code={machine.code} />
                  </div>
                </td>
              </tr>
            ))}
            {machines.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                  Aucune machine ne correspond à votre recherche.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
