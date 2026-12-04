import Link from "next/link";
import { CategoryForm } from "@/components/admin/category-form";
import { pageTitle } from "@/components/admin/theme";

export default function NewCategoryPage() {
  return (
    <div className="space-y-6">
      <header>
        <Link href="/admin/categories" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
          ← Categories
        </Link>
        <h1 className={`${pageTitle} mt-2`}>New category</h1>
      </header>
      <CategoryForm />
    </div>
  );
}
