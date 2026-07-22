"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Loader2, Lock } from "lucide-react";
import { loginAction } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full">
      {pending && <Loader2 size={16} className="animate-spin" />}
      Se connecter
    </button>
  );
}

export default function LoginForm() {
  const [state, formAction] = useFormState(loginAction, undefined);

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center justify-center rounded-lg bg-orange p-3">
          <Lock className="text-white" size={22} />
        </div>
        <h1 className="text-xl font-bold text-white">
          SV LOC <span className="text-orange">Manager</span>
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Sud Vienne Location — Espace de gestion
        </p>
      </div>

      <form action={formAction} className="card space-y-4 p-6">
        {state?.error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}
        <div>
          <label className="label" htmlFor="username">
            Utilisateur
          </label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            required
            className="input"
            placeholder="admin"
          />
        </div>
        <div>
          <label className="label" htmlFor="password">
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="input"
            placeholder="••••••••"
          />
        </div>
        <SubmitButton />
      </form>

      <p className="mt-4 text-center text-xs text-gray-500">
        Identifiants de démonstration : admin / admin123
      </p>
    </div>
  );
}
