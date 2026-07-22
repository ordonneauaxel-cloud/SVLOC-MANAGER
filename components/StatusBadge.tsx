import type { MachineStatus } from "@prisma/client";
import { MACHINE_STATUS_LABELS, cn } from "@/lib/utils";

const STATUS_STYLES: Record<MachineStatus, string> = {
  DISPONIBLE: "bg-status-available/10 text-status-available",
  LOUEE: "bg-status-rented/10 text-status-rented",
  ATELIER: "bg-status-workshop/10 text-status-workshop",
  RESERVEE: "bg-status-reserved/10 text-status-reserved",
};

export default function StatusBadge({ status }: { status: MachineStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        STATUS_STYLES[status]
      )}
    >
      {MACHINE_STATUS_LABELS[status]}
    </span>
  );
}
