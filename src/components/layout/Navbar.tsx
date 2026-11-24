"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, darkHeroRoutes } from "@/lib/site";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onDark = darkHeroRoutes.includes(pathname);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const tone = open ? "text-brand-cream" : onDark ? "text-brand-cream" : "text-brand-black";

  return (
    <header className={cn("absolute inset-x-0 top-0 z-40", tone)}>
      <nav className="mx-auto flex max-w-[1512px] items-start justify-between px-6 pt-6 md:px-10 md:pt-8 xl:px-16">
        <Link href="/" onClick={() => setOpen(false)} className="relative z-50 flex items-start gap-2 hover:opacity-80 transition-opacity">
          <span aria-hidden className="logo-mask block h-[18px] w-[18px] md:h-[22px] md:w-[22px]" />
          <span className="font-mono text-[10px] leading-[1.15] md:text-[12px]">
            Succulent
            <br />
            Spirits &amp; Co.
          </span>
        </Link>

        <ul className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-wide lg:flex xl:gap-8 xl:text-[12px]">
          {navLinks.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "transition-colors hover:text-brand-orange",
                    active && "underline underline-offset-4",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-6 w-7 flex-col items-end justify-center gap-[6px] lg:hidden"
        >
          <span className={cn("h-px w-6 bg-current transition-transform", open && "translate-y-[3.5px] rotate-45")} />
          <span className={cn("h-px w-6 bg-current transition-transform", open && "-translate-y-[3.5px] -rotate-45")} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-center bg-brand-black px-8 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ul className="flex flex-col gap-6">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="font-display text-[34px] uppercase leading-none hover:text-brand-orange">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
