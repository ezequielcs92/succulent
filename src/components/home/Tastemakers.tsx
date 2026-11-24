import ArrowLink from "@/components/ui/ArrowLink";
import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";

export default function Tastemakers() {
  return (
    <section className="bg-brand-cream text-brand-black">
      <div className="mx-auto max-w-[1512px] px-6 py-16 md:px-10 md:py-28 xl:px-16">
        <Reveal>
          <h2 className="text-center font-heading text-[clamp(64px,13vw,200px)] normal-case leading-[0.9]">
            Tastemakers
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-6 md:grid-cols-[minmax(0,420px)_1fr] md:gap-16">
          <Reveal>
            <Placeholder aspect="aspect-[3/4]" label="Tastemakers" className="md:mt-12" />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6 font-mono text-[12px] leading-[1.35] md:max-w-[520px] md:justify-self-center md:pt-24 md:text-[13px]">
            <p>
              At Succulent Spirits &amp; Co., we curate a portfolio of delicious agave spirits from independent
              producers, rooted in culture, place, and process.
            </p>
            <p className="text-right">
              Bringing these spirits from Mexico into the hands of those defining taste across Europe.
            </p>
            <p>Long-standing relationships with the people behind the spirits.</p>
            <p>A portfolio showcasing unique expressions.</p>
            <p className="text-right">Taste what is Succulent. Come back for more.</p>
            <div className="mt-4 flex justify-end">
              <ArrowLink href="/succulent">Discover our approach</ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
