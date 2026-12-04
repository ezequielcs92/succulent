import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrows, BottleGrid, Copy, Photo, StickerLink, pitch } from "@/components/catalog/parts";
import { Canvas, Rise } from "@/components/ui/canvas";
import { getCategory, getCategoryBrands, getCategoryLinks, getPublishedSlugs, type Species } from "@/lib/catalog";
import { u } from "@/lib/u";

// refreshed on demand when the panel saves; the hour is only a safety net
export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getPublishedSlugs("categories")).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const c = await getCategory(category);
  return c ? { title: `${c.name} | Succulent Spirits & Co.`, description: c.intro[0]?.slice(0, 160) } : {};
}

const DISPLAY = "font-display font-black uppercase";

/** "See all …" link: 18px label and the long Figma arrow, as the CTA with Arrow component. */
function SeeAll({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group inline-flex shrink-0 items-center whitespace-nowrap font-mono transition-colors hover:text-brand-orange" style={{ gap: u(20), fontSize: u(18), lineHeight: 1.2 }}>
      <span>{label}</span>
      <span aria-hidden className="relative block transition-transform duration-300 group-hover:translate-x-2" style={{ width: u(108), height: u(48) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/ui/arrow-dark.svg" alt="" className="absolute left-1/2 top-1/2 max-w-none" style={{ width: u(48), height: u(108), transform: "translate(-50%, -50%) rotate(90deg)" }} />
      </span>
    </Link>
  );
}

function SpeciesItem({ s, mobile }: { s: Species; mobile?: boolean }) {
  return (
    <div className="flex flex-col" style={{ width: u(mobile ? 327 : 403), gap: u(mobile ? 14 : 30) }}>
      <p className="font-mono uppercase" style={{ fontSize: u(mobile ? 18 : 24), lineHeight: pitch(mobile ? 18 : 24, 1.3) }}>
        {s.name}
      </p>
      {s.description ? (
        <p className="font-mono" style={{ width: u(mobile ? 260 : 373), fontSize: u(mobile ? 14 : 18), lineHeight: pitch(mobile ? 14 : 18, mobile ? 1.4 : 1.2), textAlign: "right" }}>
          {s.description}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Species in pairs that zigzag: one pair on the left (870px, spread, tops aligned), the next on the
 * right (874px, 65px apart, centred on each other) — as the two rows of the design.
 */
function SpeciesRows({ species }: { species: Species[] }) {
  const pairs: Species[][] = [];
  for (let i = 0; i < species.length; i += 2) pairs.push(species.slice(i, i + 2));
  return (
    <div className="flex flex-col" style={{ gap: u(70) }}>
      {pairs.map((pair, k) =>
        k % 2 === 0 ? (
          <Rise key={k}>
            <div className="flex items-start justify-between" style={{ width: u(870) }}>
              {pair.map((s) => (
                <SpeciesItem key={s.name} s={s} />
              ))}
            </div>
          </Rise>
        ) : (
          <Rise key={k}>
            <div className="ml-auto flex items-center justify-end" style={{ width: u(874), gap: u(65) }}>
              {pair.map((s) => (
                <SpeciesItem key={s.name} s={s} />
              ))}
            </div>
          </Rise>
        ),
      )}
    </div>
  );
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();
  const [brands, links] = await Promise.all([getCategoryBrands(category.id), getCategoryLinks()]);
  const others = links.filter((l) => l.slug !== category.slug);
  const tiles = brands.map((b) => ({ name: b.name, image: b.image, href: b.href, tag: category.name }));
  const titleLines = category.speciesTitle;

  return (
    <div className="bg-brand-cream text-brand-black">
      {/* Desktop — 1512px frame "Category - Mezcal / 14 inch" */}
      <div className="hidden lg:block">
        <Canvas w={1512}>
          <div style={{ paddingTop: u(155), paddingBottom: u(120) }}>
            <div style={{ paddingLeft: u(128), paddingRight: u(128) }}>
              <Rise>
                <h1 className={`${DISPLAY} whitespace-nowrap`} style={{ marginTop: u(14), fontSize: u(150), lineHeight: 0.8, letterSpacing: u(-1.5) }}>
                  {category.name}
                </h1>
              </Rise>

              {/* text left, photo right — both centred on each other */}
              {(category.intro.length || category.introImage) && (
                <Rise>
                  <div className="flex items-center justify-between" style={{ marginTop: u(80) }}>
                    <Copy items={category.intro} width={563} />
                    <Photo src={category.introImage} w={618} h={443} />
                  </div>
                </Rise>
              )}

              {/* photo left, text right */}
              {(category.origin.length || category.originImage) && (
                <Rise>
                  <div className="flex items-center" style={{ marginTop: u(80), gap: u(72) }}>
                    <Photo src={category.originImage} w={618} h={439} />
                    <Copy items={category.origin} width={560} />
                  </div>
                </Rise>
              )}

              {(titleLines || category.species.length > 0) && (
                <div style={{ marginTop: u(100) }}>
                  {titleLines ? (
                    <Rise>
                      <h2 className={`${DISPLAY} whitespace-pre-line`} style={{ width: u(1133), fontSize: u(100), lineHeight: 0.8, letterSpacing: u(-1) }}>
                        {titleLines}
                      </h2>
                    </Rise>
                  ) : null}
                  {category.species.length ? (
                    <div style={{ marginTop: u(80) }}>
                      <SpeciesRows species={category.species} />
                    </div>
                  ) : null}
                </div>
              )}

              <Rise>
                <div className="flex items-end" style={{ marginTop: u(82), gap: u(231) }}>
                  <Copy items={category.speciesText} width={746} />
                  <SeeAll href="#collection" label={`See all ${category.name}`} />
                </div>
              </Rise>

              {(category.craftText.length || category.craftImage) && (
                <>
                  {/* "Craft" script: 180px Baltiholm, turned −2.79° like the other script titles */}
                  <div className="relative" style={{ height: u(374.6) }}>
                    <Rise>
                      <p
                        className="absolute whitespace-nowrap font-heading normal-case"
                        style={{ left: u(495.78), top: u(127.17), width: u(264), fontSize: u(180), lineHeight: 0.9, transform: "rotate(-2.79deg)" }}
                      >
                        Craft
                      </p>
                    </Rise>
                  </div>
                  <Rise>
                    <div className="flex items-center" style={{ gap: u(72) }}>
                      <Photo src={category.craftImage} w={618} h={635} />
                      <Copy items={category.craftText} width={560} />
                    </div>
                  </Rise>
                </>
              )}
            </div>

            {/* The Good Stuff: arrows run off the right edge, title left, copy right-aligned */}
            {/* the eight arrows point left and end on the right margin */}
            <div className="flex justify-end" style={{ marginTop: u(100), paddingRight: u(128) }}>
              <Arrows count={8} flip />
            </div>
            <div style={{ paddingLeft: u(125), paddingRight: u(128) }}>
              <Rise>
                <h2 className={DISPLAY} style={{ marginTop: u(65), width: u(680), fontSize: u(100), lineHeight: 0.8, letterSpacing: u(-1) }}>
                  The good stuff
                </h2>
              </Rise>
              <Rise>
                <Copy items={category.portfolioText} align="right" width={739} style={{ marginTop: u(38.4), marginLeft: u(520) }} />
              </Rise>
            </div>

            <div id="collection" style={{ marginTop: u(65), scrollMarginTop: u(40) }}>
              <BottleGrid tiles={tiles} />
            </div>

            {others.length ? (
              <div className="mx-auto flex flex-col items-center" style={{ marginTop: u(108), width: u(1102.26), gap: u(52) }}>
                <Rise>
                  <h2 className={`${DISPLAY} text-center`} style={{ fontSize: u(100), lineHeight: 0.8, letterSpacing: u(-1) }}>
                    More good stuff
                  </h2>
                </Rise>
                <div className="flex flex-wrap justify-center" style={{ columnGap: u(25), rowGap: u(52) }}>
                  {others.map((l) => (
                    <StickerLink key={l.slug} href={l.published ? `/the-good-stuff/${l.slug}` : null} slug={l.slug} name={l.name} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </Canvas>
      </div>

      {/* Mobile — no 393px design yet: stacked, on the Home mobile type scale */}
      <div className="lg:hidden">
        <Canvas w={393} maxW={560}>
          <div style={{ padding: `${u(120)} ${u(33)} ${u(70)}` }}>
            <h1 className={DISPLAY} style={{ fontSize: u(62), lineHeight: 0.8, letterSpacing: u(-0.62) }}>
              {category.name}
            </h1>
            <Copy items={category.intro} fs={14} lh={1.4} style={{ marginTop: u(30) }} />
            <div style={{ marginTop: u(30) }}>
              <Photo src={category.introImage} w={327} h={234} sizes="92vw" />
            </div>
            <div style={{ marginTop: u(40) }}>
              <Photo src={category.originImage} w={327} h={232} sizes="92vw" />
            </div>
            <Copy items={category.origin} fs={14} lh={1.4} style={{ marginTop: u(30) }} />
            {titleLines ? (
              <h2 className={DISPLAY} style={{ marginTop: u(60), fontSize: u(40), lineHeight: 0.8, letterSpacing: u(-0.4) }}>
                {titleLines.replace(/\n/g, " ")}
              </h2>
            ) : null}
            <div className="flex flex-col" style={{ marginTop: u(30), gap: u(30) }}>
              {category.species.map((s) => (
                <SpeciesItem key={s.name} s={s} mobile />
              ))}
            </div>
            <Copy items={category.speciesText} fs={14} lh={1.4} style={{ marginTop: u(40) }} />
            <div className="flex justify-end" style={{ marginTop: u(24) }}>
              <SeeAll href="#collection-m" label={`See all ${category.name}`} />
            </div>
            <p className="font-heading normal-case" style={{ marginTop: u(50), fontSize: u(90), lineHeight: 0.9, transform: "rotate(-2.79deg)" }}>
              Craft
            </p>
            <div style={{ marginTop: u(20) }}>
              <Photo src={category.craftImage} w={327} h={336} sizes="92vw" />
            </div>
            <Copy items={category.craftText} fs={14} lh={1.4} style={{ marginTop: u(30) }} />
            <h2 className={DISPLAY} style={{ marginTop: u(60), fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
              The good stuff
            </h2>
            <Copy items={category.portfolioText} fs={14} lh={1.4} align="right" style={{ marginTop: u(24) }} />
            <div id="collection-m" className="grid grid-cols-2" style={{ marginTop: u(40), columnGap: u(20), rowGap: u(30) }}>
              {tiles.map((t) => {
                const body = (
                  <>
                    <div className="relative overflow-hidden" style={{ height: u(255) }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.image} alt={t.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                    </div>
                    <p className="font-mono" style={{ marginTop: u(10), fontSize: u(16), lineHeight: 1.2 }}>
                      {t.name}
                    </p>
                  </>
                );
                return t.href ? (
                  <Link key={t.name} href={t.href}>
                    {body}
                  </Link>
                ) : (
                  <div key={t.name}>{body}</div>
                );
              })}
            </div>
            {others.length ? (
              <>
                <h2 className={`${DISPLAY} text-center`} style={{ marginTop: u(60), fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
                  More good stuff
                </h2>
                <div className="flex flex-col items-center" style={{ marginTop: u(30), gap: u(14) }}>
                  {others.map((l) => (
                    l.published ? (
                      <Link key={l.slug} href={`/the-good-stuff/${l.slug}`} className="font-heading normal-case" style={{ fontSize: u(40), lineHeight: 1 }}>
                        {l.name}
                      </Link>
                    ) : (
                      <span key={l.slug} className="font-heading normal-case" style={{ fontSize: u(40), lineHeight: 1 }}>
                        {l.name}
                      </span>
                    )
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </Canvas>
      </div>
    </div>
  );
}
