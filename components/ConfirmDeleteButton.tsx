"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

export default function ConfirmDeleteButton({
  action,
  confirmMessage,
  label = "Supprimer",
  compact = false,
}: {
  action: () => Promise<void>;
  confirmMessage: string;
  label?: string;
  compact?: boolean;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <button
      type="button"
      disabled={isDeleting}
      onClick={async () => {
        if (!window.confirm(confirmMessage)) return;
        setIsDeleting(true);
        await action();
      }}
      className={
        compact
          ? "inline-flex items-center gap-1 rounded-md p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-60"
          : "btn-danger"
      }
      title={label}
    >
      {isDeleting ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
      {!compact && label}
    </button>
  );
}
