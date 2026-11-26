import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { overline } from "@/components/admin/theme";
import { hasSupabaseEnv } from "@/lib/env";

export const metadata: Metadata = {
  title: "Ingresar | Admin Succulent Spirits & Co.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#1C1C1B] px-4 py-14 font-sans">
      <div className="w-full max-w-md rounded-[2rem] bg-[#F3EFE6] p-7 shadow-[0_28px_90px_rgba(0,0,0,0.45)] sm:p-9">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/ui/logo-footer.svg" alt="Succulent Spirits & Co." className="h-auto w-56" />
        <p className={`${overline} mt-8`}>Panel de administración</p>
        <h1 className="mt-2 font-display text-5xl font-black uppercase leading-[0.85] text-[#1C1C1B]">Ingresar</h1>
        <p className="mt-3 text-sm leading-6 text-[#6E6A61]">Artículos de What’s Pouring y productos del sitio.</p>

        <div className="mt-8">
          {hasSupabaseEnv() ? (
            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>
          ) : (
            <p className="rounded-xl bg-white px-4 py-3 text-sm text-[#6E6A61]">
              El panel todavía no está conectado a la base de datos. Falta configurar las variables de Supabase.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
