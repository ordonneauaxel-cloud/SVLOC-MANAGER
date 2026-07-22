import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatCard({
  label,
  value,
  icon: Icon,
  accent = "default",
  hint,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: "default" | "orange" | "green" | "blue" | "red";
  hint?: string;
}) {
  const accentClasses: Record<string, string> = {
    default: "bg-gray-100 text-ink",
    orange: "bg-orange/10 text-orange",
    green: "bg-status-available/10 text-status-available",
    blue: "bg-status-rented/10 text-status-rented",
    red: "bg-status-workshop/10 text-status-workshop",
  };

  return (
    <div className="card flex items-start justify-between p-5">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
        {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
      </div>
      <div className={cn("rounded-md p-2", accentClasses[accent])}>
        <Icon size={20} />
      </div>
    </div>
  );
}
