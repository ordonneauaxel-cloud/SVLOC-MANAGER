import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import MachineForm from "@/components/MachineForm";
import { updateMachine } from "../../actions";

export default async function EditMachinePage({ params }: { params: { id: string } }) {
  const machine = await prisma.machine.findUnique({ where: { id: params.id } });

  if (!machine) {
    notFound();
  }

  const boundAction = updateMachine.bind(null, machine.id);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Modifier {machine.code}</h1>
        <p className="text-sm text-gray-500">Mettez à jour les informations de la machine.</p>
      </div>
      <MachineForm
        initialValues={{
          code: machine.code,
          category: machine.category,
          status: machine.status,
          brand: machine.brand,
          model: machine.model,
          serialNumber: machine.serialNumber ?? "",
          plate: machine.plate ?? "",
          year: machine.year?.toString() ?? "",
          hours: machine.hours.toString(),
          purchasePrice: machine.purchasePrice.toString(),
          dailyRate: machine.dailyRate.toString(),
          weeklyRate: machine.weeklyRate.toString(),
          monthlyRate: machine.monthlyRate.toString(),
          nextVgp: machine.nextVgp,
          nextMaintenance: machine.nextMaintenance,
          active: machine.active,
        }}
        action={boundAction}
        submitLabel="Enregistrer les modifications"
      />
    </div>
  );
}
