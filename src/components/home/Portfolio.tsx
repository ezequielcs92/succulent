import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";

const mono = "font-mono text-[12px] leading-[1.35] md:text-[13px]";

export default function Portfolio() {
  return (
    <section className="bg-brand-cream text-brand-black">
      <div className="mx-auto max-w-[1512px] px-6 pb-16 md:px-10 md:pb-28 xl:px-16">
        <Reveal>
          <h2 className="text-[clamp(44px,8vw,110px)] font-black leading-[0.85]">Our Portfolio</h2>
        </Reveal>

        {/* Row 1: copy left, wide landscape right */}
        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-0">
          <Reveal className={`${mono} flex flex-col gap-4 md:max-w-[340px] md:pt-16`}>
            <p>We curate guided first by flavor.</p>
            <p>By terroir.</p>
            <p className="text-right">
              Our selection is an invitation to explore Mexico’s finest agave spirits.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Placeholder aspect="aspect-[16/9]" label="Agave field" />
          </Reveal>
        </div>

        {/* Row 2: portrait left, copy right */}
        <div className="mt-8 grid gap-8 md:mt-0 md:grid-cols-[1fr_1fr] md:gap-0">
          <Reveal className="md:max-w-[460px]">
            <Placeholder aspect="aspect-[4/5]" label="Jimador" />
          </Reveal>
          <Reveal delay={0.1} className={`${mono} flex flex-col gap-4 md:ml-auto md:max-w-[340px] md:pt-24 md:text-right`}>
            <p>By process.</p>
            <p>We seek distillates that have a genuine identity.</p>
            <p>Character. Precision. A sense of place.</p>
          </Reveal>
        </div>

        {/* Row 3: copy left, landscape right */}
        <div className="mt-8 grid gap-8 md:mt-0 md:grid-cols-[1fr_1.1fr] md:gap-0">
          <Reveal className={`${mono} flex flex-col gap-4 md:max-w-[300px] md:pt-12`}>
            <p>By people.</p>
            <div>
              <p>Across regions.</p>
              <p>Across profiles.</p>
              <p>Across expressions of agave.</p>
            </div>
            <p className="mt-16 text-right">Each bottle earns its place. Because it is all about artisanal terroir.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Placeholder aspect="aspect-[4/3]" label="Producers" />
          </Reveal>
        </div>

        <Reveal className={`${mono} mt-10 flex flex-col items-end gap-3 md:mt-14`}>
          <p>Spirits worth savoring. Spirits worth sharing.</p>
          <p>Succulent Spirits.</p>
        </Reveal>
      </div>
    </section>
  );
}
