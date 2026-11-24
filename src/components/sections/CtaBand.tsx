import ArrowLink from "@/components/ui/ArrowLink";
import Placeholder from "@/components/ui/Placeholder";

interface CtaBandProps {
  /** Left, top-aligned line(s) */
  headline: React.ReactNode;
  /** Optional middle line (right-aligned on desktop) */
  middle?: React.ReactNode;
  /** Bottom-right line */
  aside: React.ReactNode;
  image?: string;
}

/** Full-width photo band with the "Contact us" call to action, shown above the footer. */
export default function CtaBand({ headline, middle, aside, image }: CtaBandProps) {
  return (
    <section className="relative isolate min-h-[420px] overflow-hidden bg-brand-black text-brand-cream md:min-h-[560px]">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      ) : (
        <Placeholder tone="dark" aspect="" className="absolute inset-0 -z-10 h-full" />
      )}
      <div className="absolute inset-0 -z-10 bg-brand-black/35" />

      <div className="mx-auto grid h-full min-h-[420px] max-w-[1512px] grid-rows-[auto_1fr_auto] gap-8 px-6 py-12 font-mono text-[12px] leading-[1.3] md:min-h-[560px] md:px-10 md:py-16 md:text-[14px] xl:px-16">
        <p className="max-w-[300px]">{headline}</p>
        <p className="max-w-[360px] self-center md:ml-[12%]">{middle}</p>
        <div className="flex items-end justify-between gap-6">
          <ArrowLink href="/contact">Contact us</ArrowLink>
          <p className="max-w-[260px] text-right">{aside}</p>
        </div>
      </div>
    </section>
  );
}
