import Link from "next/link";
import { Canvas, T } from "@/components/ui/canvas";
import { u } from "@/lib/u";

const CREAM = "#E8E2D4";

function GoodStuffLink() {
  return (
    <Link href="/the-good-stuff" className="underline underline-offset-[0.12em] transition-colors hover:text-brand-orange">
      The Good Stuff →
    </Link>
  );
}

/** First screen: looping video with the headline (1512x916 frame, 393x673 on mobile). */
export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-black text-brand-cream">
      <video autoPlay loop muted playsInline preload="auto" className="absolute inset-0 -z-20 h-full w-full object-cover">
        <source src="/videos/hero-web.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-brand-black/25" />

      {/* Desktop */}
      <div className="hidden lg:block">
        <Canvas w={1512} h={916}>
          <T as="h1" x={209} y={259} w={1094} fs={150} ls={-1.5} lh={0.8} ta="center" f="display" c={CREAM} reveal={false}>
            Purveyors of the good stuff
          </T>
          <T x={982} y={658} w={402} c={CREAM} delay={0.5}>
            {"We are purveyors of\n\nseeking "}
            <GoodStuffLink />
          </T>
          <T x={982} y={680} w={402} ta="right" c={CREAM} delay={0.5}>
            Succulent Spirits for those
          </T>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ui/asterisk.svg" alt="" className="absolute max-w-none" style={{ left: u(1024), top: u(720), width: u(81), height: u(81) }} />
        </Canvas>
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <Canvas w={393} h={673} maxW={560}>
          <T as="h1" x={33} y={198} w={328} fs={62} ls={-0.62} lh={0.8} ta="center" f="display" c={CREAM} reveal={false}>
            {"Purveyors \nof the good stuff"}
          </T>
          <T x={85} y={418} w={275} fs={14} lh={1.4} c={CREAM} delay={0.5}>
            {"We are purveyors of\n\nseeking "}
            <GoodStuffLink />
          </T>
          <T x={85} y={439} w={275} fs={14} ta="right" c={CREAM} delay={0.5}>
            Succulent Spirits for those
          </T>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ui/asterisk-mobile.svg" alt="" className="absolute max-w-none" style={{ left: u(112.7), top: u(475), width: u(54), height: u(60) }} />
        </Canvas>
      </div>
    </section>
  );
}
