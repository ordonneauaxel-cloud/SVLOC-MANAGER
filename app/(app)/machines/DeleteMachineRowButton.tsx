"use client";

import ConfirmDeleteButton from "@/components/ConfirmDeleteButton";
import { deleteMachine } from "./actions";

export default function DeleteMachineRowButton({ id, code }: { id: string; code: string }) {
  return (
    <ConfirmDeleteButton
      compact
      confirmMessage={`Supprimer définitivement la machine "${code}" ?`}
      action={() => deleteMachine(id)}
    />
  );
}
