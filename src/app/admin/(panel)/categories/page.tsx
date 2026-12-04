import Link from "next/link";
import { IconPlus } from "@/components/admin/icons";
import { overline, pageTitle, primaryButton } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";

type Row = { id: string; slug: string; name: string; position: number; published: boolean; brands: { count: number }[] };

export default async function CategoriesPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("categories").select("id, slug, name, position, published, brands(count)").order("position").order("name");
  const rows = (data ?? []) as Row[];

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={overline}>Catalogue</p>
          <h1 className={pageTitle}>Categories</h1>
          <p className="mt-2 text-sm text-[#6E6A61]">Each category has its own page under The Good Stuff.</p>
        </div>
        <Link href="/admin/categories/new" className={primaryButton}>
          <IconPlus className="size-4" /> Add category
        </Link>
      </header>

      {saved ? <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">“{saved}” was saved.</p> : null}

      <div className="overflow-x-auto rounded-2xl border border-[#1C1C1B]/8 bg-white shadow-[0_10px_30px_rgba(28,28,27,0.05)]">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead className="border-b border-[#1C1C1B]/10 bg-[#FAF8F3] text-xs font-bold uppercase tracking-[0.08em] text-[#6E6A61]">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Brands</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C1B]/8">
            {rows.map((c) => (
              <tr key={c.id} className="hover:bg-[#FCFBF8]">
                <td className="px-4 py-3">
                  <Link href={`/admin/categories/${c.id}`} className="font-bold text-[#1C1C1B] hover:text-[#DE6439]">
                    {c.name}
                  </Link>
                  <p className="text-xs text-[#8F8A80]">/the-good-stuff/{c.slug}</p>
                </td>
                <td className="px-4 py-3 tabular-nums text-[#6E6A61]">{c.brands?.[0]?.count ?? 0}</td>
                <td className="px-4 py-3 tabular-nums text-[#6E6A61]">{c.position}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${c.published ? "bg-emerald-50 text-emerald-700" : "bg-[#F1EBDD] text-[#6E6A61]"}`}>
                    {c.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <Link href={`/admin/categories/${c.id}`} className="font-bold text-[#DE6439] hover:underline">
                    Edit
                  </Link>
                  {c.published ? (
                    <Link href={`/the-good-stuff/${c.slug}`} target="_blank" className="ml-4 font-semibold text-[#8F8A80] hover:text-[#1C1C1B]">
                      View
                    </Link>
                  ) : null}
                </td>
              </tr>
            ))}
            {!rows.length ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-[#8F8A80]">
                  No categories yet. Create the first one with “Add category”.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
