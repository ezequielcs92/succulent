import Link from "next/link";
import type { ComponentType } from "react";
import { IconArrow, IconArticle, IconBell, IconBottle, IconDraft, IconEyeOff, IconImage, IconPlus } from "@/components/admin/icons";
import { overline, pageTitle } from "@/components/admin/theme";
import { requireStaff } from "@/lib/admin/auth";
import { fechaCorta } from "@/lib/admin/format";

function StatCard({
  title,
  value,
  detail,
  href,
  tone,
  Icon,
}: {
  title: string;
  value: number;
  detail: string;
  href: string;
  tone: string;
  Icon: ComponentType<{ className?: string }>;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-[#1C1C1B]/8 bg-white p-6 shadow-[0_10px_30px_rgba(28,28,27,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(28,28,27,0.12)]"
    >
      <div className="flex items-start justify-between">
        <span className={`rounded-xl p-3 ${tone}`}>
          <Icon className="size-6" />
        </span>
        <IconArrow className="size-4 text-[#C9C2B5] transition group-hover:text-[#DE6439]" />
      </div>
      <p className="mt-4 text-sm font-semibold text-[#6E6A61]">{title}</p>
      <p className="mt-1 text-3xl font-black tabular-nums text-[#1C1C1B]">{value}</p>
      <p className="mt-1 text-xs text-[#8F8A80]">{detail}</p>
    </Link>
  );
}

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export default async function AdminPage() {
  const { supabase } = await requireStaff();

  const [
    { count: publicados },
    { count: borradores },
    { count: sinPortada },
    { count: destacados },
    { count: visibles },
    { count: ocultos },
    { count: sinFoto },
    { data: pendientes },
    { data: ultimos },
  ] = await Promise.all([
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("published", false),
    supabase.from("posts").select("id", { count: "exact", head: true }).is("cover_image", null),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("featured", true).eq("published", true),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("active", true),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("active", false),
    supabase.from("products").select("id", { count: "exact", head: true }).is("image", null),
    supabase.from("posts").select("id, title, published_on, updated_at").eq("published", false).order("updated_at", { ascending: false }).limit(5),
    supabase.from("posts").select("id, title, slug, published, featured, published_on").order("published_on", { ascending: false }).limit(6),
  ]);

  const alertas = [
    ...(publicados && !destacados
      ? [{ texto: "No published article is featured: the listing leads with the newest", href: "/admin/posts?status=published", Icon: IconArticle }]
      : []),
    ...(sinPortada ? [{ texto: `${plural(sinPortada, "article", "articles")} without a cover photo`, href: "/admin/posts?status=no-cover", Icon: IconImage }] : []),
    ...(sinFoto ? [{ texto: `${plural(sinFoto, "product", "products")} without a photo (not shown)`, href: "/admin/products?status=no-photo", Icon: IconImage }] : []),
    ...(ocultos ? [{ texto: `${plural(ocultos, "product", "products")} hidden from the site`, href: "/admin/products?status=hidden", Icon: IconEyeOff }] : []),
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={overline}>Purveyors of the good stuff</p>
          <h1 className={pageTitle}>Dashboard</h1>
        </div>
        <p className="text-sm font-medium text-[#6E6A61]">
          Updated {new Date().toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Amsterdam" })}
        </p>
      </header>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Published articles"
          value={publicados ?? 0}
          detail="Live on What’s Pouring"
          href="/admin/posts?status=published"
          tone="bg-sky-50 text-sky-600"
          Icon={IconArticle}
        />
        <StatCard
          title="Drafts"
          value={borradores ?? 0}
          detail="Saved, not published"
          href="/admin/posts?status=drafts"
          tone="bg-amber-50 text-amber-600"
          Icon={IconDraft}
        />
        <StatCard
          title="Visible products"
          value={visibles ?? 0}
          detail="In the Home “Pour In” section"
          href="/admin/products?status=visible"
          tone="bg-emerald-50 text-emerald-600"
          Icon={IconBottle}
        />
        <StatCard
          title="Hidden products"
          value={ocultos ?? 0}
          detail="Saved but off the site"
          href="/admin/products?status=hidden"
          tone="bg-[#FDF0EA] text-[#DE6439]"
          Icon={IconEyeOff}
        />
      </section>

      <section className="grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-[#1C1C1B]/8 bg-white p-7 shadow-[0_10px_30px_rgba(28,28,27,0.05)]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-3 font-sans text-xl font-black normal-case text-[#1C1C1B]">
              <IconBell className="size-6 text-amber-500" /> Drafts in progress
            </h2>
            {pendientes?.length ? (
              <span className="rounded-full bg-[#FDECEC] px-3 py-1 text-xs font-bold text-[#C0392B]">
                {plural(borradores ?? pendientes.length, "pending", "pending")}
              </span>
            ) : null}
          </div>

          <div className="mt-6 flex flex-col gap-3">
            {pendientes?.length ? (
              pendientes.map((post) => (
                <Link
                  key={post.id}
                  href={`/admin/posts/${post.id}`}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-[#FAF8F3] p-4 transition hover:bg-[#F1EBDD]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="rounded-xl bg-white p-2 shadow-sm">
                      <IconDraft className="size-5 text-[#DE6439]" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-bold">{post.title}</p>
                      <p className="text-xs text-[#6E6A61]">Last edited {fechaCorta(post.updated_at)}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-[#DE6439]">Continue →</span>
                </Link>
              ))
            ) : (
              <p className="rounded-2xl bg-[#FAF8F3] p-8 text-center text-sm text-[#6E6A61]">No drafts pending.</p>
            )}
          </div>

          {alertas.length ? (
            <div className="mt-6 flex flex-col gap-2 border-t border-[#1C1C1B]/8 pt-5">
              {alertas.map(({ texto, href, Icon }) => (
                <Link
                  key={href + texto}
                  href={href}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#DE6439] transition hover:bg-[#FDF0EA]"
                >
                  <Icon className="size-4" /> {texto}
                  <IconArrow className="ml-auto size-4" />
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <div className="rounded-3xl bg-[#1C1C1B] p-7 text-white shadow-[0_18px_45px_rgba(28,28,27,0.25)]">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-white/60">Quick actions</h2>
          <div className="mt-5 flex flex-col gap-3">
            <Link
              href="/admin/posts/new"
              className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-bold text-[#1C1C1B] transition hover:bg-[#F3EFE6]"
            >
              <IconPlus className="size-4" /> New article
            </Link>
            <Link href="/admin/products/new" className="rounded-xl bg-[#F1774E] px-4 py-3.5 text-center text-sm font-bold transition hover:bg-[#DE6439]">
              Add product
            </Link>
            <Link href="/whats-pouring" target="_blank" className="rounded-xl bg-white/10 px-4 py-3.5 text-center text-sm font-bold transition hover:bg-white/15">
              View What’s Pouring
            </Link>
            <Link
              href="/"
              target="_blank"
              className="mt-1 rounded-xl border border-white/20 px-4 py-3 text-center text-sm font-semibold text-white/70 transition hover:text-white"
            >
              View site
            </Link>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-[#1C1C1B]/8 bg-white p-7 shadow-[0_10px_30px_rgba(28,28,27,0.05)]">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-sans text-xl font-black normal-case text-[#1C1C1B]">Latest articles</h2>
          <Link href="/admin/posts" className="text-sm font-bold text-[#DE6439]">
            View all →
          </Link>
        </div>

        <div className="mt-4 divide-y divide-[#1C1C1B]/8">
          {ultimos?.length ? (
            ultimos.map((post) => (
              <Link
                key={post.id}
                href={`/admin/posts/${post.id}`}
                className="grid gap-3 py-4 transition hover:bg-[#FCFBF8] md:grid-cols-[1fr_auto_auto] md:items-center"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold">{post.title}</p>
                  <p className="text-sm text-[#6E6A61]">{fechaCorta(post.published_on)}</p>
                </div>
                {post.featured ? <span className="rounded-full bg-[#FDF0EA] px-2.5 py-1 text-xs font-bold text-[#DE6439]">★ Featured</span> : <span />}
                <span
                  className={`justify-self-start rounded-full px-2.5 py-1 text-xs font-bold md:justify-self-end ${
                    post.published ? "bg-emerald-50 text-emerald-700" : "bg-[#F1EBDD] text-[#6E6A61]"
                  }`}
                >
                  {post.published ? "Published" : "Draft"}
                </span>
              </Link>
            ))
          ) : (
            <p className="py-8 text-sm text-[#6E6A61]">No articles yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
