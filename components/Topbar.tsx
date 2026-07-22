import { Search, LogOut, UserCircle } from "lucide-react";
import { logoutAction } from "@/app/(app)/actions";

export default function Topbar({ username }: { username: string }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="relative w-full max-w-md">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Rechercher une machine, un client..."
          className="w-full rounded-md border border-gray-200 bg-surface py-2 pl-9 pr-3 text-sm text-ink placeholder-gray-400 focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-ink">
          <UserCircle size={20} className="text-gray-500" />
          <span className="font-medium">{username}</span>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-500 transition hover:bg-gray-100 hover:text-ink"
            title="Déconnexion"
          >
            <LogOut size={16} />
            Déconnexion
          </button>
        </form>
      </div>
    </header>
  );
}
