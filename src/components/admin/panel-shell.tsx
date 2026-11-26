import Link from "next/link";
import { signOut } from "@/lib/admin/session-actions";
import { AdminNav } from "./admin-nav";
import { IconGlobe, IconLogout } from "./icons";

const roleLabel: Record<string, string> = {
  admin: "Administrador",
  editor: "Editor",
};

export function PanelShell({ children, userLabel, role }: { children: React.ReactNode; userLabel: string; role: string }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F3EFE6] font-sans text-[#1C1C1B] lg:flex-row">
      {/* Menú lateral de borde a borde y fijo en desktop, como el panel de referencia. */}
      <aside className="flex shrink-0 flex-col bg-[#1C1C1B] text-white lg:sticky lg:top-0 lg:h-screen lg:w-64">
        <Link href="/admin" className="flex flex-col items-start gap-2 border-b border-white/10 px-6 py-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ui/logo-footer.svg" alt="Succulent Spirits & Co." className="h-auto w-44 invert" />
          <span className="rounded-md bg-[#F1774E]/25 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#F7A587]">
            Admin
          </span>
        </Link>

        <AdminNav role={role} />

        <div className="border-t border-white/10 px-6 py-5">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/35">Sesión</p>
          <p className="mt-1.5 truncate text-sm font-bold">{userLabel}</p>
          <p className="text-xs text-white/50">{roleLabel[role] ?? role}</p>
          <div className="mt-4 flex flex-col gap-1">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-white/60 transition hover:bg-white/8 hover:text-white"
            >
              <IconGlobe className="size-4" /> Ver sitio
            </Link>
            <form action={signOut}>
              <button className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-[#F7A587] transition hover:bg-white/8">
                <IconLogout className="size-4" /> Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">{children}</main>
    </div>
  );
}
