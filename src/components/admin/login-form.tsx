"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { field, label, primaryButton } from "./theme";

const errores: Record<string, string> = {
  "Invalid login credentials": "Email o contraseña incorrectos.",
  "Email not confirmed": "Esta cuenta todavía no confirmó su email.",
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(
    searchParams.get("error") === "sin-acceso" ? "Esta cuenta no tiene acceso al panel. Pedile a un administrador que te habilite." : null,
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
      setError(errores[fallo.message] ?? "No se pudo ingresar. Probá de nuevo.");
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
          Contraseña
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={field} />
      </div>

      {error ? <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p> : null}

      <button disabled={enviando} className={`${primaryButton} w-full py-3.5`}>
        {enviando ? "Ingresando…" : "Ingresar"}
      </button>
    </form>
  );
}
