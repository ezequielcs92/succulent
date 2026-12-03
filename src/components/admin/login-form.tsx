"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { field, label, primaryButton } from "./theme";

const errores: Record<string, string> = {
  "Invalid login credentials": "Wrong email or password.",
  "Email not confirmed": "This account has not confirmed its email yet.",
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(
    searchParams.get("error") === "no-access" ? "This account has no access to the panel. Ask an administrator to enable it." : null,
  );
  const [enviando, setEnviando] = useState(false);

  async function ingresar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError(null);
    setEnviando(true);

    const datos = new FormData(evento.currentTarget);
    const { error: fallo } = await createClient().auth.signInWithPassword({
      email: String(datos.get("email") ?? "").trim(),
      password: String(datos.get("password") ?? ""),
    });

    if (fallo) {
      setEnviando(false);
      setError(errores[fallo.message] ?? "Could not sign in. Please try again.");
      return;
    }

    // solo destinos dentro del panel: un ?redirect= externo no puede sacar a nadie del sitio
    const destino = searchParams.get("redirect");
    router.push(destino?.startsWith("/admin") ? destino : "/admin");
    router.refresh();
  }

  return (
    <form onSubmit={ingresar} className="space-y-5">
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="password" className={label}>
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={field} />
      </div>

      {error ? <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p> : null}

      <button disabled={enviando} className={`${primaryButton} w-full py-3.5`}>
        {enviando ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
