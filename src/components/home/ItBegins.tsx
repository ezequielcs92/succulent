import ArrowLink from "@/components/ui/ArrowLink";
import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";

export default function ItBegins() {
  return (
    <section className="bg-brand-cream text-brand-black">
      <div className="mx-auto max-w-[1512px] px-6 pb-20 md:px-10 md:pb-32 xl:px-16">
        <Reveal>
          <h2 className="text-[clamp(44px,8vw,110px)] font-black leading-[0.85]">It Begins</h2>
          <p className="font-heading text-[clamp(32px,5vw,70px)] normal-case leading-[1] pl-2">on The Ground</p>
        </Reveal>

        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_minmax(0,520px)] md:gap-16">
          <Reveal className="flex flex-col gap-6 font-mono text-[12px] leading-[1.35] md:max-w-[460px] md:text-[13px]">
            <p>
              Dry earth. Volcanic soil. Relentless sun. Agave grows slowly, marked by land and by the hands of those who
              know when they are mature.
            </p>
            <p className="text-right">Cut, then cooked in heat and time. Crushed under stone – fibers, juice, weight.</p>
            <p className="text-right">Fermenting in open air, sometimes guided, sometimes left to chance.</p>
            <p className="text-right">Distilled once, then again.</p>
            <p>All following &amp; respecting the rhythm of Nature.</p>
            <p>
              Each expression carries its own profile – bright, citrusy, fresh, or deep, smoky, earthy – always echoing
              its origin.
            </p>
            <div className="mt-2">
              <ArrowLink href="/agave-culture">Learn more about Agave Culture</ArrowLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Placeholder aspect="aspect-[4/5]" label="Piñas de agave" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
