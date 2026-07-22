import ClientForm from "@/components/ClientForm";
import { createClient } from "../actions";

export default function NewClientPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Ajouter un client</h1>
        <p className="text-sm text-gray-500">Renseignez les informations du nouveau client.</p>
      </div>
      <ClientForm action={createClient} submitLabel="Créer le client" />
    </div>
  );
}
