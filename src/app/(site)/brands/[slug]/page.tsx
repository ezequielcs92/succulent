import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MexicoMap } from "@/components/catalog/MexicoMap";
import { Arrows, BottleGrid, Copy, Photo, Tag } from "@/components/catalog/parts";
import { Canvas, Rise } from "@/components/ui/canvas";
import { getBrand, getBrandProducts, getPublishedSlugs } from "@/lib/catalog";
import { u } from "@/lib/u";

// refreshed on demand when the panel saves; the hour is only a safety net
export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getPublishedSlugs("brands")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = await getBrand(slug);
  return b ? { title: `${b.name} | Succulent Spirits & Co.`, description: b.intro[0]?.slice(0, 160) } : {};
}

const DISPLAY = "font-display font-black uppercase";

/* Gallery boxes of the design: two columns, 20px apart, staggered heights. */
const GALLERY = [
  { w: 618, h: 376 },
  { w: 617, h: 459 },
  { w: 618, h: 583 },
  { w: 618, h: 500 },
];

function WebsiteButton({ href, mobile }: { href: string; mobile?: boolean }) {
  const label = href.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const k = mobile ? 0.8 : 1;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex items-center justify-center text-brand-cream transition-opacity hover:opacity-85"
      style={{ width: u(375.626 * k), height: u(59.438 * k) }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/ui/web-button.svg" alt="" className="absolute inset-0 h-full w-full max-w-none" />
      <span className="relative whitespace-nowrap font-mono" style={{ fontSize: u(mobile ? 14 : 18), lineHeight: 1.2 }}>
        {label}
      </span>
    </a>
  );
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand) notFound();
  const products = await getBrandProducts(brand.id);
  const tiles = products.map((p) => ({ name: p.name, image: p.image }));
  const [g0, g1, g2, g3] = brand.gallery;

  return (
    <div className="bg-brand-cream text-brand-black">
      {/* Desktop — 1512px frame "Brand - Mal Bien / 14 inch" */}
      <div className="hidden lg:block">
        <Canvas w={1512}>
          <div style={{ paddingTop: u(155), paddingBottom: u(48) }}>
            <div style={{ paddingLeft: u(128), paddingRight: u(128) }}>
              <Rise>
                <div className="flex items-center" style={{ marginTop: u(71), gap: u(20) }}>
                  <div className="flex shrink-0 flex-col" style={{ width: u(746), gap: u(30) }}>
                    <div className="flex flex-col items-start" style={{ gap: u(20) }}>
                      {brand.tag ? <Tag wide>{brand.tag}</Tag> : null}
                      <h1 className="font-mono uppercase" style={{ fontSize: u(50), lineHeight: u(65) }}>
                        {brand.name}
                      </h1>
                    </div>
                    <Copy items={brand.intro} width={618} />
                  </div>
                  <Photo src={brand.introImage} w={490} h={450} priority />
                </div>
              </Rise>

              {brand.regions.length || brand.regionsText.length ? (
                <Rise>
                  <div className="flex items-center" style={{ marginTop: u(80), gap: u(80) }}>
                    <MexicoMap regions={brand.regions} />
                    <Copy items={brand.regionsText} width={446} />
                  </div>
                </Rise>
              ) : null}

              {brand.rangeText.length ? (
                <Rise>
                  <Copy items={brand.rangeText} width={846} style={{ marginTop: u(80) }} />
                </Rise>
              ) : null}

              {tiles.length ? (
                <Rise>
                  <div className="flex items-end" style={{ marginTop: u(100), marginLeft: u(1), gap: u(69) }}>
                    <h2 className={`${DISPLAY} shrink-0 whitespace-nowrap`} style={{ width: u(680), fontSize: u(100), lineHeight: 0.8, letterSpacing: u(-1) }}>
                      The good stuff
                    </h2>
                    <Arrows count={5} />
                  </div>
                </Rise>
              ) : null}
            </div>

            {tiles.length ? (
              <div style={{ marginTop: u(60) }}>
                <BottleGrid tiles={tiles} />
              </div>
            ) : null}

            <div style={{ paddingLeft: u(128), paddingRight: u(128) }}>
              {brand.whyA.length || brand.whyB.length ? (
                <>
                  {/* "Why we love it": 180px script turned −2.79°, its box 155px below the grid */}
                  <div className="relative" style={{ height: u(377.99) }}>
                    <Rise>
                      <p
                        className="absolute whitespace-nowrap font-heading normal-case"
                        style={{ left: u(423.47), top: u(117.16), width: u(785), fontSize: u(180), lineHeight: 0.9, transform: "rotate(-2.79deg)" }}
                      >
                        Why we love it
                      </p>
                    </Rise>
                  </div>
                  <Rise>
                    <Copy items={brand.whyA} width={801} />
                  </Rise>
                  <Rise>
                    <Copy items={brand.whyB} width={617} align="right" style={{ marginTop: u(60), marginLeft: u(638) }} />
                  </Rise>
                </>
              ) : null}

              {brand.website ? (
                <Rise>
                  <div className="flex justify-center" style={{ marginTop: u(80) }}>
                    <WebsiteButton href={brand.website} />
                  </div>
                </Rise>
              ) : null}

              {brand.gallery.length ? (
                <div className="flex" style={{ marginTop: u(100), gap: u(20) }}>
                  <div className="flex flex-col" style={{ gap: u(20) }}>
                    {g0 ? <Rise><Photo src={g0} {...GALLERY[0]} /></Rise> : null}
                    {g2 ? <Rise><Photo src={g2} {...GALLERY[2]} /></Rise> : null}
                  </div>
                  <div className="flex flex-col" style={{ gap: u(20) }}>
                    {g1 ? <Rise><Photo src={g1} {...GALLERY[1]} /></Rise> : null}
                    {g3 ? <Rise><Photo src={g3} {...GALLERY[3]} /></Rise> : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </Canvas>
      </div>

      {/* Mobile — no 393px design yet: stacked, on the Home mobile type scale */}
      <div className="lg:hidden">
        <Canvas w={393} maxW={560}>
          <div style={{ padding: `${u(120)} ${u(33)} ${u(70)}` }}>
            {brand.tag ? <Tag wide style={{ transform: "scale(0.8)", transformOrigin: "left center" }}>{brand.tag}</Tag> : null}
            <h1 className="font-mono uppercase" style={{ marginTop: u(12), fontSize: u(34), lineHeight: 1.2 }}>
              {brand.name}
            </h1>
            <Copy items={brand.intro} fs={14} lh={1.4} style={{ marginTop: u(20) }} />
            <div style={{ marginTop: u(30) }}>
              <Photo src={brand.introImage} w={327} h={300} sizes="92vw" />
            </div>
            {brand.regions.length ? (
              <div style={{ marginTop: u(40) }}>
                <MexicoMap regions={brand.regions} scale={327 / 729.296} />
              </div>
            ) : null}
            <Copy items={brand.regionsText} fs={14} lh={1.4} style={{ marginTop: u(30) }} />
            <Copy items={brand.rangeText} fs={14} lh={1.4} style={{ marginTop: u(30) }} />
            {tiles.length ? (
              <>
                <h2 className={DISPLAY} style={{ marginTop: u(60), fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
                  The good stuff
                </h2>
                <div className="grid grid-cols-2" style={{ marginTop: u(30), columnGap: u(20), rowGap: u(30) }}>
                  {tiles.map((t) => (
                    <div key={t.name}>
                      <div className="relative overflow-hidden" style={{ height: u(255) }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t.image} alt={t.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                      </div>
                      <p className="font-mono" style={{ marginTop: u(10), fontSize: u(14), lineHeight: 1.2 }}>
                        {t.name}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
            {brand.whyA.length || brand.whyB.length ? (
              <p className="font-heading normal-case" style={{ marginTop: u(60), fontSize: u(70), lineHeight: 0.9, transform: "rotate(-2.79deg)" }}>
                Why we love it
              </p>
            ) : null}
            <Copy items={brand.whyA} fs={14} lh={1.4} style={{ marginTop: u(30) }} />
            <Copy items={brand.whyB} fs={14} lh={1.4} align="right" style={{ marginTop: u(30) }} />
            {brand.website ? (
              <div className="flex justify-center" style={{ marginTop: u(40) }}>
                <WebsiteButton href={brand.website} mobile />
              </div>
            ) : null}
            <div className="flex flex-col" style={{ marginTop: u(40), gap: u(12) }}>
              {brand.gallery.map((g, i) => (
                <Photo key={g} src={g} w={327} h={Math.round((327 * GALLERY[i].h) / GALLERY[i].w)} sizes="92vw" />
              ))}
            </div>
          </div>
        </Canvas>
      </div>
    </div>
  );
}
