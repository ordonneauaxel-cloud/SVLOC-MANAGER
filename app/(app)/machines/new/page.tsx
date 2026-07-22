import MachineForm from "@/components/MachineForm";
import { createMachine } from "../actions";

export default function NewMachinePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Ajouter une machine</h1>
        <p className="text-sm text-gray-500">
          Renseignez les informations de la nouvelle machine du parc.
        </p>
      </div>
      <MachineForm action={createMachine} submitLabel="Créer la machine" />
    </div>
  );
}
