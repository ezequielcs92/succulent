import Image from "next/image";
import { ArrowCta, Canvas, T } from "@/components/ui/canvas";

const CREAM = "#E8E2D4";

export interface CtaTexts {
  /** top-left line */
  a: string;
  /** middle line, right-aligned (optional) */
  b?: string;
  /** bottom-right line (optional) */
  c?: string;
}

interface CtaBandProps {
  /** Still frame: poster for `video`, or the whole background when there is no video. */
  image: string;
  /** Looping muted background video (the Figma band is a video). */
  video?: string;
  /** Desktop and mobile frames place the three lines at different spots. */
  texts: CtaTexts;
  /** Black overlay strength over the photograph. */
  tint?: number;
  /** Desktop positions (x of left/right edge are Figma values) */
  desktop: { a: { x: number; y: number; w: number }; b?: { x: number; y: number; w: number }; c?: { x: number; y: number; w: number }; cta: { cx: number; y: number } };
  mobile: { a: { x: number; y: number; w: number }; b?: { x: number; y: number; w: number }; c?: { x: number; y: number; w: number }; cta: { cx: number; y: number } };
  /** Desktop band height in Figma px (Home: the footer overlaps the 622px band by 3px) */
  h?: number;
  /** Mobile band height in Figma px */
  mobileH?: number;
}

/** Full-bleed photo band with "Contact us", shown above the footer on Home and Succulent. */
export default function CtaBand({ image, video, texts, tint = 0.1, desktop, mobile, h = 619, mobileH = 652 }: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-green text-brand-cream">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      {video && (
        <video autoPlay loop muted playsInline preload="metadata" poster={image} aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover">
          <source src={video} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 -z-10 bg-black" style={{ opacity: tint }} />

      <div className="hidden lg:block">
        <Canvas w={1512} h={h}>
          <T x={desktop.a.x} y={desktop.a.y} w={desktop.a.w} c={CREAM}>{texts.a}</T>
          {texts.b && desktop.b && (
            <T x={desktop.b.x} y={desktop.b.y} w={desktop.b.w} ta="right" c={CREAM}>{texts.b}</T>
          )}
          {texts.c && desktop.c && (
            <T x={desktop.c.x} y={desktop.c.y} w={desktop.c.w} ta="right" c={CREAM}>{texts.c}</T>
          )}
          <ArrowCta href="/contact" label="Contact us" cx={desktop.cta.cx} y={desktop.cta.y} tone="cream" />
        </Canvas>
      </div>

      <div className="lg:hidden">
        <Canvas w={393} h={mobileH} maxW={560}>
          <T x={mobile.a.x} y={mobile.a.y} w={mobile.a.w} fs={14} lh={1.4} c={CREAM}>{texts.a}</T>
          {texts.b && mobile.b && (
            <T x={mobile.b.x} y={mobile.b.y} w={mobile.b.w} fs={14} lh={1.4} ta="right" c={CREAM}>{texts.b}</T>
          )}
          {texts.c && mobile.c && (
            <T x={mobile.c.x} y={mobile.c.y} w={mobile.c.w} fs={14} lh={1.4} c={CREAM}>{texts.c}</T>
          )}
          <ArrowCta href="/contact" label="Contact us" cx={mobile.cta.cx} y={mobile.cta.y} tone="cream" fs={14} canvasW={393} />
        </Canvas>
      </div>
    </section>
  );
}
