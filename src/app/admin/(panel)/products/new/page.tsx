import Link from "next/link";
import { ProductForm } from "@/components/admin/product-form";
import { pageTitle } from "@/components/admin/theme";

export default function NuevoProductoPage() {
  return (
    <div className="space-y-6">
      <header>
        <Link href="/admin/products" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
          ← Products
        </Link>
        <h1 className={`${pageTitle} mt-2`}>New product</h1>
      </header>
      <ProductForm />
    </div>
  );
}
