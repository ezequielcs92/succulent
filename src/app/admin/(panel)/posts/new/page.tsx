import Link from "next/link";
import { PostForm } from "@/components/admin/post-form";
import { pageTitle } from "@/components/admin/theme";

export default function NuevoArticuloPage() {
  return (
    <div className="space-y-6">
      <header>
        <Link href="/admin/posts" className="text-sm font-bold text-[#8F8A80] hover:text-[#DE6439]">
          ← What’s Pouring
        </Link>
        <h1 className={`${pageTitle} mt-2`}>New article</h1>
      </header>
      <PostForm />
    </div>
  );
}
