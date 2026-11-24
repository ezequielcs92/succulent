import type { Metadata } from "next";
import ArrowLink from "@/components/ui/ArrowLink";
import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Succulent | Succulent Spirits & Co.",
  description: "Importers. Purveyors. Tastemakers. The story behind Succulent Spirits & Co.",
};

const mono = "font-mono text-[12px] leading-[1.35] md:text-[13px]";
const script = "font-heading normal-case leading-[0.95] text-[clamp(56px,9vw,130px)]";
const wrap = "mx-auto max-w-[1512px] px-6 md:px-10 xl:px-16";

export default function SucculentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[560px] h-[80svh] items-center justify-center overflow-hidden bg-brand-green text-brand-cream">
        <Placeholder tone="dark" aspect="" className="absolute inset-0 -z-10 h-full" />
        <div className="absolute inset-0 -z-10 bg-brand-green/60" />
        <div className="px-6 text-center">
          <h1 className="font-display text-[clamp(44px,8.5vw,128px)] font-black uppercase leading-[0.86] tracking-[-0.01em]">
            Importers
            <br />
            Purveyors
            <br />
            Tastemakers
          </h1>
          <p className="mx-auto mt-8 max-w-[420px] font-mono text-[11px] leading-[1.35] md:text-[13px]">
            A portfolio grounded in origin, character, and the people behind each bottle.
          </p>
        </div>
      </section>

      <div className="bg-brand-cream text-brand-black">
        {/* What drives us */}
        <section className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2 md:py-28`}>
          <Reveal>
            <h2 className="text-[clamp(40px,6.5vw,92px)] font-black leading-[0.88]">
              What drives
              <br />
              us forward?
            </h2>
            <p className={`${mono} mt-6 max-w-[300px]`}>
              To carry agave, in all its expressions, into Europe’s tables, bars, and ways of gathering.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:justify-self-end md:w-[78%]">
            <Placeholder aspect="aspect-[4/5]" label="Gathering" />
          </Reveal>
        </section>

        {/* Our story */}
        <section className={`${wrap} pb-16 md:pb-28`}>
          <Reveal className="text-center">
            <h2 className="text-[clamp(40px,6.5vw,92px)] font-black leading-[0.88]">Our Story</h2>
            <p className="font-heading text-[clamp(26px,3.6vw,54px)] normal-case leading-[1.1]">
              It began with a shared passion.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,420px)_1fr] md:gap-20">
            <Reveal>
              <Placeholder aspect="aspect-[4/5]" label="Jimador" />
            </Reveal>
            <Reveal delay={0.1} className={`${mono} flex flex-col gap-6 md:max-w-[460px]`}>
              <p>Mexico. Agave.</p>
              <p>
                Spirits inspired by land and hands.
                <br />A European love for heritage, craft, and savoring The Good Stuff.
              </p>
              <p className="text-right">
                Agave was finding its moment
                <br />
                we chose to go deeper.
              </p>
              <p>
                Beyond the surface.
                <br />
                Beyond the obvious.
              </p>
              <p>
                The Mexican art of coming together. Around a table. Over a glass. Sharing stories, laughter, and the
                pleasure of being together.
              </p>
              <p>
                Careful curation.
                <br />
                Richer stories.
                <br />
                Cultural depth – back in the glass.
              </p>
              <p className="text-right">
                So we built something different.
                <br />
                Succulent Spirits &amp; Co.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Purveyors */}
        <section className={`${wrap} pb-16 md:pb-28`}>
          <Reveal>
            <h2 className={script}>Purveyors</h2>
          </Reveal>
          <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
            <Reveal>
              <Placeholder aspect="aspect-[3/4]" label="Bartender" />
            </Reveal>
            <Reveal delay={0.1} className={`${mono} flex flex-col gap-6 md:max-w-[480px]`}>
              <p>
                Across Europe, we import and distribute our spirits, working closely with bars, restaurants, hotels,
                and liquor stores guided by taste.
              </p>
              <p className="text-right">
                Our portfolio lives through our partners. On curated shelves, within spaces where taste is hard.
              </p>
              <p>
                We build relationships over time. With those who see spirits not just as products, but as expressions
                of place and craft.
              </p>
              <p>
                A community.
                <br />
                Interconnected.
                <br />
                Evolving.
              </p>
              <p className="text-right">Carried by those who pour, serve, and return to The Good Stuff.</p>
              <div className="flex justify-end">
                <ArrowLink href="/contact">Work with Succulent</ArrowLink>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Curators */}
        <section className={`${wrap} pb-16 md:pb-28`}>
          <Reveal>
            <h2 className={script}>Curators</h2>
          </Reveal>
          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_minmax(0,340px)] md:gap-16">
            <Reveal className={`${mono} flex flex-col gap-6 md:max-w-[480px]`}>
              <p>
                We work closely with our partners to build thoughtful agave spirits’ portfolios – balanced across
                profiles, occasions, and ways of drinking.
              </p>
              <p>
                From mixology to sipping, we help define coherent selections, bold, adventurous, contemporary and
                relevant to their audience.
              </p>
              <p>Beyond the bottle, we curate moments around agave.</p>
              <p>
                MASTERCLASSES.
                <br />
                BLIND TASTINGS.
                <br />
                AGAVE CLUBS.
              </p>
              <p className="text-right">
                Experiences that expand understanding, nurture appreciation on an authentic level.
              </p>
              <ArrowLink href="/the-good-stuff">Discover The Good Stuff</ArrowLink>
            </Reveal>
            <Reveal delay={0.1}>
              <Placeholder aspect="aspect-[3/4]" label="Cocktail" />
            </Reveal>
          </div>
        </section>

        {/* Brand builders */}
        <section className={`${wrap} pb-16 md:pb-28`}>
          <Reveal>
            <h2 className={script}>Brand builders</h2>
          </Reveal>
          <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
            <Reveal>
              <Placeholder aspect="aspect-[3/4]" label="Community" />
            </Reveal>
            <Reveal delay={0.1} className={`${mono} flex flex-col gap-6 md:max-w-[480px]`}>
              <p>
                We work closely with the brands we represent, creating tailored activations that introduce them to the
                European hospitality and spirits community.
              </p>
              <p className="text-right">
                Producers and founders regularly join us in Europe, opening space for direct exchange.
              </p>
              <p className="text-right">Masterclasses. Suppers. Social gatherings.</p>
              <p>Encounters that strengthen relationships and build presence.</p>
              <p>
                In collaboration with institutional and cultural partners, including the Mexican Consulate in The Hague
                and Instituto Cervantes in Utrecht.
              </p>
              <p className="text-right">Helping agave brands grow within new cultural contexts.</p>
            </Reveal>
          </div>
        </section>

        {/* We believe */}
        <section className={`${wrap} pb-20 text-center md:pb-32`}>
          <Reveal>
            <h2 className="mx-auto max-w-[900px] text-[clamp(34px,5.5vw,80px)] font-black leading-[0.9]">
              We believe in doing things together
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={`${mono} mx-auto mt-10 flex max-w-[420px] flex-col gap-8`}>
            <p>In collaboration over competition.</p>
            <p>
              In respecting where things come from:
              <br />
              Land.
              <br />
              Makers.
              <br />
              Cultures.
            </p>
            <p>
              We value diversity in every sense.
              <br />
              Of thought.
              <br />
              Of people.
              <br />
              Of expression.
            </p>
            <p>
              What we build is a community.
              <br />
              Of discerning drinkers, bartenders, makers, and partners.
            </p>
            <p>
              Connected by craft.
              <br />
              By curiosity.
              <br />
              By a shared appreciation for The Good Stuff!
            </p>
          </Reveal>
        </section>
      </div>

      <CtaBand
        headline="For those who care about what is in the glass – and what stands behind it."
        aside="The Good Stuff speaks for itself."
      />
    </>
  );
}
