import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ClientForm from "@/components/ClientForm";
import { updateClient } from "../../actions";

export default async function EditClientPage({ params }: { params: { id: string } }) {
  const client = await prisma.client.findUnique({ where: { id: params.id } });

  if (!client) {
    notFound();
  }

  const boundAction = updateClient.bind(null, client.id);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Modifier {client.company}</h1>
        <p className="text-sm text-gray-500">Mettez à jour les informations du client.</p>
      </div>
      <ClientForm
        initialValues={{
          company: client.company,
          contactName: client.contactName ?? "",
          phone: client.phone ?? "",
          email: client.email ?? "",
          address: client.address ?? "",
          postalCode: client.postalCode ?? "",
          city: client.city ?? "",
          siret: client.siret ?? "",
          vatNumber: client.vatNumber ?? "",
          defaultDiscount: client.defaultDiscount.toString(),
          paymentTermDays: client.paymentTermDays.toString(),
          active: client.active,
        }}
        action={boundAction}
        submitLabel="Enregistrer les modifications"
      />
    </div>
  );
}
