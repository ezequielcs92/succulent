import type { Metadata } from "next";
import { PanelShell } from "@/components/admin/panel-shell";
import { requireStaff } from "@/lib/admin/auth";

export const metadata: Metadata = {
  title: "Admin | Succulent Spirits & Co.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { staff } = await requireStaff();
  return (
    <PanelShell userLabel={staff.name} role={staff.role}>
      {children}
    </PanelShell>
  );
}
