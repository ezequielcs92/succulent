import Link from "next/link";
import { BrandForm, type CategoryOption } from "@/components/admin/brand-form";
import { pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";

export default async function NewBrandPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("categories").select("id, name").order("position").order("name");

  return (
    <div className="space-y-6">
      <header>
        <Link href="/admin/brands" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
          ← Brands
        </Link>
        <h1 className={`${pageTitle} mt-2`}>New brand</h1>
      </header>
      <BrandForm categories={(data ?? []) as CategoryOption[]} />
    </div>
  );
}
