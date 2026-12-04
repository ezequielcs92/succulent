"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";
import { IconArticle, IconBottle, IconDashboard, IconImage } from "./icons";

type NavItem = {
  label: string;
  href: string;
  roles: string[];
  Icon: ComponentType<{ className?: string }>;
};

const ALL = ["admin", "editor"];

const sections: { title: string; items: NavItem[] }[] = [
  {
    title: "General",
    items: [{ label: "Dashboard", href: "/admin", roles: ALL, Icon: IconDashboard }],
  },
  {
    title: "Content",
    items: [
      { label: "What’s Pouring", href: "/admin/posts", roles: ALL, Icon: IconArticle },
    ],
  },
  {
    title: "Catalogue",
    items: [
      { label: "Categories", href: "/admin/categories", roles: ALL, Icon: IconImage },
      { label: "Brands", href: "/admin/brands", roles: ALL, Icon: IconBottle },
      { label: "Products", href: "/admin/products", roles: ALL, Icon: IconBottle },
    ],
  },
];

export function AdminNav({ role }: { role: string }) {
  const pathname = usePathname();

  // "/admin" solo se marca en la portada; el resto también en sus subpáginas,
  // así "Productos" queda activo mientras se edita uno.
  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="flex-1 overflow-y-auto py-4">
      {sections.map((section) => {
        const visibles = section.items.filter((item) => item.roles.includes(role));
        if (!visibles.length) return null;

        return (
          <div key={section.title} className="mb-4">
            <p className="px-6 pb-2 pt-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/35">{section.title}</p>
            {visibles.map(({ label, href, Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`mx-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#F1774E] text-white shadow-[0_10px_30px_rgba(241,119,78,0.35)]"
                      : "text-white/60 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <Icon className="size-[1.1rem] shrink-0" />
                  {label}
                </Link>
              );
            })}
          </div>
        );
      })}
    </nav>
  );
}
