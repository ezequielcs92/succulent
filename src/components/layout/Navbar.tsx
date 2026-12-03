"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, darkHeroRoutes } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Header laid over the first screen of every page.
 * Desktop follows the 1512px frame (logo 193px, links 20px / 40px gap inside a 1256px column);
 * mobile follows the 393px frame (logo 160px + three-line menu icon).
 */
const Navbar = () => {
  // ISR regenerations of the home page report "/index" instead of "/": without this the
  // cream-on-video navbar falls back to black once the cached page is revalidated
  const rawPath = usePathname();
  const pathname = rawPath === "/index" ? "/" : rawPath;
  const [open, setOpen] = useState(false);
  const onDark = darkHeroRoutes.includes(pathname);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = open || onDark;
  const logo = light ? "/images/ui/logo-nav-cream.svg" : "/images/ui/logo-nav-dark.svg";

  return (
    <header className={cn("absolute inset-x-0 top-0 z-40", light ? "text-brand-cream" : "text-brand-black")}>
      {/* Desktop */}
      <div
        className="mx-auto hidden max-w-[1512px] lg:block [container-type:inline-size]"
        style={{ "--u": "calc(100cqw / 1512)" } as React.CSSProperties}
      >
        <nav
          className="flex items-center justify-between"
          style={{ margin: `calc(${onDark ? 49 : 55} * var(--u)) calc(128 * var(--u)) 0` }}
        >
          <Link href="/" aria-label="Succulent Spirits & Co. — home" className="block transition-opacity hover:opacity-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="Succulent Spirits & Co." style={{ width: "calc(193 * var(--u))", height: "calc(44.69 * var(--u))" }} />
          </Link>
          <ul
            className="flex items-center font-mono uppercase"
            style={{ gap: "calc(40 * var(--u))", fontSize: "calc(20 * var(--u))", lineHeight: 1 }}
          >
            {navLinks.map((l) => {
              const active = pathname === l.href || pathname.startsWith(l.href + "/");
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={cn("whitespace-nowrap transition-colors hover:text-brand-orange", active && "underline underline-offset-[0.18em]")}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Mobile */}
      <div
        className="mx-auto max-w-[560px] lg:hidden [container-type:inline-size]"
        style={{ "--u": "calc(100cqw / 393)" } as React.CSSProperties}
      >
        <nav className="relative z-50 flex items-center justify-between" style={{ margin: "calc(43 * var(--u)) calc(33 * var(--u)) 0", height: "calc(55 * var(--u))" }}>
          <Link href="/" onClick={() => setOpen(false)} aria-label="Succulent Spirits & Co. — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="Succulent Spirits & Co." style={{ width: "calc(160 * var(--u))", height: "calc(37 * var(--u))" }} />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative block"
            style={{ width: "calc(30 * var(--u))", height: "calc(21.5 * var(--u))" }}
          >
            {[0.75, 10.75, 20.75].map((top, i) => (
              <span
                key={top}
                className="absolute left-0 block w-full rounded-full bg-current transition-all duration-300"
                style={{
                  height: "1.5px",
                  top: `calc(${open ? 10.75 : top} * var(--u))`,
                  opacity: open && i === 1 ? 0 : 1,
                  transform: open ? (i === 0 ? "rotate(45deg)" : i === 2 ? "rotate(-45deg)" : undefined) : undefined,
                }}
              />
            ))}
          </button>
        </nav>
      </div>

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
              <Link href={l.href} onClick={() => setOpen(false)} className="font-display text-[34px] font-black uppercase leading-none hover:text-brand-orange">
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
