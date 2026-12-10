import type { Metadata } from "next";
import Image from "next/image";
import { ArrowCta, Canvas, Pic, Rise, T } from "@/components/ui/canvas";
import CtaBand from "@/components/sections/CtaBand";
import ScrollFocus from "@/components/ui/scroll-focus";
import { u } from "@/lib/u";

export const metadata: Metadata = {
  title: "Succulent | Succulent Spirits & Co.",
  description: "Importers. Purveyors. Tastemakers. The story behind Succulent Spirits & Co.",
};

const CREAM = "#E8E2D4";

/* Copy is transcribed from the approved 1512px frame ("Succulent / 1512px / 14 inch"). */
const copy = {
  drives: "To carry agave, in all its expressions, into Europe’s tables, bars, and ways of gathering.",
  mexico: "Mexico. Agave.",
  inspired: "Spirits inspired by land and hands.\nA European love for heritage, craft,\nand savoring The Good Stuff.",
  moment: "Agave was finding its moment.\nWe chose to go deeper.",
  beyond:
    "Beyond the surface.\nBeyond the obvious.\n\nThe Mexican art of coming together.\nAround a table. Over a glass.\nSharing stories, laughter, and the pleasure of being together.",
  curation: "Careful curation.\nRicher stories.\nCultural depth — back in the glass.",
  built: "So we built something different. Succulent Spirits & Co.",
  across:
    "Across Europe, we import and distribute our spirits, working closely with bars, restaurants, hotels, and liquor stores guided by taste.",
  lives: "Our portfolio lives through our partners.\nOn curated shelves, within spaces where \ntaste is shared.",
  relationships:
    "We build relationships over time.\nWith those who see spirits not just as \nproducts, but as expressions of place and craft.\n\n\nA community.\nInterconnected.\nEvolving.",
  carried: "Carried by those who pour, serve,\nand return to The Good Stuff.",
  partners:
    "We work closely with our partners to build thoughtful agave spirits’ portfolios — balanced across profiles, occasions, and ways of drinking.",
  mixology:
    "From mixology to sipping, we help define coherent selections, bold, adventurous, contemporary and relevant to their audience.",
  bottle: "Beyond the bottle, we curate moments around agave.\n\nMASTERCLASSES.\nBLIND TASTINGS.\nAGAVE CLUBS.",
  experiences: "Experiences that expand understanding, nurture appreciation on an authentic level.",
  activations:
    "We work closely with the brands we represent, creating tailored activations that introduce them to the European hospitality and spirits community.",
  producers: "Producers and founders regularly join us in Europe, opening space for\ndirect exchange.",
  suppers: "Masterclasses. Suppers.\nSocial gatherings.",
  encounters:
    "Encounters that strengthen relationships and build presence.\n\n\nIn collaboration with institutional and cultural partners, including the Mexican Consulate in The Hague and Instituto Cervantes in Utrecht.",
  grow: "Helping agave brands grow within new cultural contexts.",
};

const believe = {
  title: "We believe in doing things together",
  a: "In collaboration over competition.",
  b: "In respecting where things come from.\nLand.\nMakers.\nCultures.",
  c: "We value diversity in every sense.\nOf thought.\nOf people.\nOf expression.",
  d: "What we build is a community.\nOf discerning drinkers, bartenders, makers, and partners.",
  e: "Connected by craft.\nBy curiosity.\nBy a shared appreciation for The Good Stuff!",
};

/* "We believe": each paragraph gets most of a screen, so they take focus one at a time while scrolling
   (designer's request; the frame stacks them close together). */
const SCREEN = "flex min-h-[80svh] items-center justify-center";

function Believe() {
  const lines = [believe.a, believe.b, believe.c, believe.d, believe.e];
  return (
    <Canvas w={1512}>
      <ScrollFocus className="flex flex-col items-center text-center" style={{ marginLeft: u(129), width: u(1256) }}>
        <Rise>
          <h2 className="font-display font-black uppercase" style={{ width: u(1002), fontSize: u(100), lineHeight: 0.8, letterSpacing: u(-1) }}>
            {believe.title}
          </h2>
        </Rise>
        {lines.map((t, i) => (
          <div key={t} className={SCREEN}>
            {/* 32px at the designer's request; the frame's columns (373 / 489px at 18px) grow with it, so lines break alike */}
            <p data-focus-item className="whitespace-pre-wrap font-mono" style={{ width: u(i < 3 ? 663 : 869), fontSize: u(32), lineHeight: 1.2 }}>
              {t}
            </p>
          </div>
        ))}
      </ScrollFocus>
    </Canvas>
  );
}

/* ───────── Desktop (1512px frame). Figma y has 800 subtracted: the header owns 0–800. ───────── */
function Desktop() {
  return (
    <Canvas w={1512} h={4852}>
      {/* What drives us forward? */}
      <T as="h2" x={129} y={263.5} w={617} fs={100} ls={-1} lh={0.8} f="display">
        What drives us forward?
      </T>
      <T x={257} y={478.5} w={489}>{copy.drives}</T>
      <Pic src="/images/succulent/drives.webp" x={816} y={100} w={568} h={585} pos="center bottom" />

      {/* Our Story */}
      <T as="h2" x={256} y={785} w={1002} fs={130} ls={-1.3} lh={0.8} ta="center" f="display">
        Our Story
      </T>
      <T x={303} y={917} w={905} fs={100} lh={0.9} f="script" rot={-2.79}>
        It began with a shared passion.
      </T>
      <Pic src="/images/succulent/story.webp" x={129} y={1099.4} w={702} h={624} pos="center bottom" />
      <T x={896} y={1099.4} w={489} scrub>{copy.mexico}</T>
      <T x={896} y={1171.4} w={489} scrub>{copy.inspired}</T>
      <T x={896} y={1287.4} w={489} ta="right" scrub>{copy.moment}</T>
      <T x={896} y={1381.4} w={489} scrub>{copy.beyond}</T>
      <T x={896} y={1563} w={421} scrub>{copy.curation}</T>
      <T x={1025} y={1679} w={360} scrub>{copy.built}</T>

      {/* Purveyors */}
      <T as="h2" x={122.5} y={1773.7} w={1004.6} fs={280} lh={0.9} f="script" rot={-2.79}>
        Purveyors
      </T>
      <Pic src="/images/succulent/purveyors.webp" x={255} y={2024.5} w={447} h={580} />
      <T x={763} y={2008.5} w={621}>{copy.across}</T>
      <T x={895} y={2124.5} w={489} ta="right">{copy.lives}</T>
      <T x={763} y={2240.5} w={619}>{copy.relationships}</T>
      <T x={893} y={2466.5} w={489} ta="right">{copy.carried}</T>
      <ArrowCta href="/contact" label="Work with Succulent" x={1024} y={2580.5} />

      {/* Curators */}
      <T as="h2" x={253.5} y={2732.8} w={1004.6} fs={280} lh={0.9} ta="center" f="script" rot={-2.79}>
        Curators
      </T>
      <Pic src="/images/succulent/curators.webp" x={819} y={2906.5} w={566} h={734} />
      <T x={128} y={3009.5} w={621} ta="right">{copy.partners}</T>
      <T x={131} y={3125.5} w={489}>{copy.mixology}</T>
      <T x={131} y={3241.5} w={619}>{copy.bottle}</T>
      <T x={258} y={3401.5} w={489} ta="right">{copy.experiences}</T>
      <ArrowCta href="/the-good-stuff" label="Discover The Good Stuff" x={128} y={3514.5} />

      {/* Brand builders */}
      <T as="h2" x={131.5} y={3782.3} w={1248.6} fs={280} ls={0.6} lh={0.9} ta="right" f="script" rot={-2.79}>
        Brand builders
      </T>
      <Pic src="/images/succulent/builders.webp" x={126} y={4006} w={566} h={734} />
      <T x={827} y={4075} w={489}>{copy.activations}</T>
      <T x={953} y={4213} w={431} ta="right">{copy.producers}</T>
      <T x={952} y={4329} w={432} ta="right">{copy.suppers}</T>
      <T x={827} y={4423} w={491}>{copy.encounters}</T>
      <T x={952} y={4649} w={432} ta="right">{copy.grow}</T>
    </Canvas>
  );
}

/* ───────── Mobile: not designed in Figma, adapted from the Home mobile type scale (14px / 1.4). ───────── */
function Script({ children, align = "left" }: { children: string; align?: "left" | "right" | "center" }) {
  return (
    <Rise>
      <h2
        className="font-heading normal-case"
        style={{ fontSize: u(80), lineHeight: 0.9, textAlign: align, transform: "rotate(-2.79deg)", margin: `${u(40)} 0 ${u(24)}` }}
      >
        {children}
      </h2>
    </Rise>
  );
}

function P({ children, right, w = 260, mt = 24 }: { children: string; right?: boolean; w?: number; mt?: number }) {
  return (
    <Rise>
      <p
        className="whitespace-pre-wrap font-mono"
        style={{
          width: u(w),
          marginTop: u(mt),
          marginLeft: right ? "auto" : 0,
          textAlign: right ? "right" : "left",
          fontSize: u(14),
          lineHeight: 1.4,
        }}
      >
        {children}
      </p>
    </Rise>
  );
}

function Photo({ src, h, pos = "center" }: { src: string; h: number; pos?: string }) {
  return (
    <Rise>
      <div className="relative overflow-hidden" style={{ height: u(h), marginTop: u(30) }}>
        <Image src={src} alt="" fill sizes="(max-width: 560px) 92vw, 520px" className="object-cover" style={{ objectPosition: pos }} />
      </div>
    </Rise>
  );
}

function Mobile() {
  return (
    <Canvas w={393} maxW={560}>
      <div style={{ padding: `${u(70)} ${u(33)} ${u(70)}` }}>
        <Rise>
          <h2 className="font-display font-black uppercase" style={{ fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
            What drives us forward?
          </h2>
        </Rise>
        <P>{copy.drives}</P>
        <Photo src="/images/succulent/drives.webp" h={337} pos="center bottom" />

        <div style={{ marginTop: u(90) }}>
          <Rise>
            <h2 className="text-center font-display font-black uppercase" style={{ fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}>
              Our Story
            </h2>
          </Rise>
          <Rise>
            <p
              className="text-center font-heading normal-case"
              style={{ fontSize: u(50), lineHeight: 0.9, transform: "rotate(-2.79deg)", margin: `${u(14)} 0 ${u(10)}` }}
            >
              It began with a shared passion.
            </p>
          </Rise>
        </div>
        <Photo src="/images/succulent/story.webp" h={290} pos="center bottom" />
        <P mt={30}>{copy.mexico}</P>
        <P>{copy.inspired}</P>
        <P right>{copy.moment}</P>
        <P>{copy.beyond}</P>
        <P>{copy.curation}</P>
        <P right>{copy.built}</P>

        <Script>Purveyors</Script>
        <P mt={0}>{copy.across}</P>
        <P right>{copy.lives}</P>
        <P>{copy.relationships}</P>
        <Photo src="/images/succulent/purveyors.webp" h={420} />
        <P right>{copy.carried}</P>
        <div className="flex justify-center" style={{ marginTop: u(30), position: "relative", height: u(30) }}>
          <ArrowCta href="/contact" label="Work with Succulent" cx={163.5} y={0} fs={14} canvasW={327} />
        </div>

        <Script align="right">Curators</Script>
        <P right mt={0} w={327}>{copy.partners}</P>
        <P w={260}>{copy.mixology}</P>
        <Photo src="/images/succulent/curators.webp" h={420} />
        <P>{copy.bottle}</P>
        <P right>{copy.experiences}</P>
        <div className="relative" style={{ marginTop: u(30), height: u(30) }}>
          <ArrowCta href="/the-good-stuff" label="Discover The Good Stuff" cx={163.5} y={0} fs={14} canvasW={327} />
        </div>

        <Script>Brand builders</Script>
        <Photo src="/images/succulent/builders.webp" h={420} />
        <P>{copy.activations}</P>
        <P right>{copy.producers}</P>
        <P right>{copy.suppers}</P>
        <P>{copy.encounters}</P>
        <P right>{copy.grow}</P>

        <Rise>
          <h2
            className="text-center font-display font-black uppercase"
            style={{ marginTop: u(80), fontSize: u(50), lineHeight: 0.8, letterSpacing: u(-0.5) }}
          >
            {believe.title}
          </h2>
        </Rise>
        <ScrollFocus className="flex flex-col items-center text-center">
          {[believe.a, believe.b, believe.c, believe.d, believe.e].map((t) => (
            <div key={t} className={SCREEN}>
              <p data-focus-item className="whitespace-pre-wrap font-mono" style={{ width: u(327), fontSize: u(24), lineHeight: 1.3 }}>
                {t}
              </p>
            </div>
          ))}
        </ScrollFocus>
      </div>
    </Canvas>
  );
}

export default function SucculentPage() {
  return (
    <>
      {/* Header: photograph with the three-word headline (1512x800) */}
      <section className="relative isolate overflow-hidden bg-brand-black text-brand-cream">
        <Image src="/images/succulent/header.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/40" />
        <div className="hidden lg:block">
          <Canvas w={1512} h={800}>
            <T as="h1" x={404} y={265} w={704} fs={110} ls={-1.1} lh={0.8} ta="center" f="display" c={CREAM} reveal={false}>
              {"Importers\nPurveyors Tastemakers"}
            </T>
            <T x={447} y={574} w={566} c={CREAM} delay={0.4}>
              A portfolio grounded in origin, character,
            </T>
            <T x={499} y={611} w={566} ta="right" c={CREAM} delay={0.4}>
              and the people behind each bottle.
            </T>
          </Canvas>
        </div>
        <div className="lg:hidden">
          <Canvas w={393} h={673} maxW={560}>
            <T as="h1" x={33} y={190} w={327} fs={50} ls={-0.5} lh={0.8} ta="center" f="display" c={CREAM} reveal={false}>
              {"Importers\nPurveyors\nTastemakers"}
            </T>
            <T x={46} y={440} w={301} fs={14} lh={1.4} ta="center" c={CREAM} delay={0.4}>
              A portfolio grounded in origin, character, and the people behind each bottle.
            </T>
          </Canvas>
        </div>
      </section>

      <div className="bg-brand-cream text-brand-black">
        <div className="hidden lg:block">
          <Desktop />
          <Believe />
        </div>
        <div className="lg:hidden">
          <Mobile />
        </div>
      </div>

      <CtaBand
        image="/images/succulent/cta.webp"
        video="/videos/succulent-cta.mp4"
        texts={{
          a: "For those who care about what is in the glass — and what stands behind it.",
          b: "The Good Stuff speaks for itself.",
        }}
        h={622}
        desktop={{ a: { x: 127, y: 141, w: 363 }, b: { x: 1021, y: 341, w: 365 }, cta: { cx: 245, y: 433 } }}
        mobile={{ a: { x: 33, y: 41, w: 261 }, b: { x: 100, y: 231, w: 260 }, cta: { cx: 197, y: 581 } }}
      />
    </>
  );
}
