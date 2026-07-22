"use client";

import ConfirmDeleteButton from "@/components/ConfirmDeleteButton";
import { deleteClient } from "./actions";

export default function DeleteClientRowButton({ id, company }: { id: string; company: string }) {
  return (
    <ConfirmDeleteButton
      compact
      confirmMessage={`Supprimer définitivement le client "${company}" ?`}
      action={() => deleteClient(id)}
    />
  );
}
