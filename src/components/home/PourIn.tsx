"use client";

import { useState } from "react";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import { categories, products, type Category } from "@/data/products";
import { cn } from "@/lib/utils";

function BottlePlaceholder() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#c9bfa8]">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.35), transparent 60%), repeating-linear-gradient(115deg, rgba(0,0,0,0.04) 0 3px, transparent 3px 11px)",
        }}
      />
      <svg viewBox="0 0 40 100" className="absolute bottom-[8%] left-1/2 h-[72%] -translate-x-1/2 fill-brand-black/70" aria-hidden>
        <rect x="16" y="0" width="8" height="8" />
        <rect x="14" y="8" width="12" height="6" />
        <path d="M14 14h12l6 18v62a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V32z" />
      </svg>
    </div>
  );
}

export default function PourIn() {
  const [active, setActive] = useState<Category>("mezcal");
  const current = categories.find((c) => c.id === active)!;
  const items = products.filter((p) => p.category === active);

  return (
    <section className="bg-brand-cream text-brand-black">
      <div className="mx-auto max-w-[1512px] px-6 pb-16 md:px-10 md:pb-24 xl:px-16">
        <Reveal>
          <h2 className="text-center text-[clamp(44px,8vw,110px)] font-black leading-[0.85]">Pour In</h2>
        </Reveal>

        <div role="tablist" aria-label="Spirit categories" className="mt-6 flex flex-wrap justify-center gap-3 md:mt-8">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "pixel-tag px-6 py-2 font-heading text-[22px] leading-none transition-colors md:px-8 md:text-[28px]",
                active === c.id ? "bg-brand-orange text-brand-black" : "bg-brand-tan text-brand-black/80 hover:bg-brand-tan/70",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div key={active} className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-10 md:grid-cols-5 md:gap-x-4 md:gap-y-10">
          {items.map((p, i) => (
            <Reveal key={p.name} delay={(i % 5) * 0.05}>
              <div>
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={p.name} className="aspect-[4/5] w-full object-cover" />
                ) : (
                  <BottlePlaceholder />
                )}
                <p className="mt-2 font-mono text-[10px] leading-[1.25] md:text-[11px]">{p.name}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <ArrowLink href="/the-good-stuff">{current.exploreLabel}</ArrowLink>
        </div>
      </div>
    </section>
  );
}
