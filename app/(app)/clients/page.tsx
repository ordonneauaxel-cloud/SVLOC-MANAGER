import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import ClientFilters from "./ClientFilters";
import DeleteClientRowButton from "./DeleteClientRowButton";

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const { q } = searchParams;

  const where: Prisma.ClientWhereInput = q
    ? {
        OR: [
          { company: { contains: q, mode: "insensitive" } },
          { contactName: { contains: q, mode: "insensitive" } },
          { city: { contains: q, mode: "insensitive" } },
        ],
      }
    : {};

  const clients = await prisma.client.findMany({
    where,
    orderBy: { company: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Clients</h1>
          <p className="text-sm text-gray-500">
            {clients.length} client{clients.length > 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/clients/new" className="btn-primary">
          <Plus size={16} />
          Ajouter un client
        </Link>
      </div>

      <div className="card p-4">
        <Suspense fallback={<div className="h-10" />}>
          <ClientFilters />
        </Suspense>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-surface text-xs uppercase text-gray-400">
              <th className="px-4 py-3">Société</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Téléphone</th>
              <th className="px-4 py-3">Ville</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id} className="border-b border-gray-100 last:border-0 hover:bg-surface/60">
                <td className="px-4 py-3 font-medium">
                  <Link href={`/clients/${client.id}`} className="hover:text-orange">
                    {client.company}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-600">{client.contactName || "—"}</td>
                <td className="px-4 py-3 text-gray-600">{client.phone || "—"}</td>
                <td className="px-4 py-3 text-gray-600">{client.city || "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      client.active
                        ? "inline-flex items-center rounded-full bg-status-available/10 px-2.5 py-1 text-xs font-semibold text-status-available"
                        : "inline-flex items-center rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600"
                    }
                  >
                    {client.active ? "Actif" : "Inactif"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/clients/${client.id}/edit`}
                      className="rounded-md px-3 py-1.5 text-sm font-medium text-ink hover:bg-gray-100"
                    >
                      Modifier
                    </Link>
                    <DeleteClientRowButton id={client.id} company={client.company} />
                  </div>
                </td>
              </tr>
            ))}
            {clients.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                  Aucun client ne correspond à votre recherche.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
