import { ArrowCta, Canvas, Pic, T } from "@/components/ui/canvas";

const copy = {
  earth: "Dry earth. Red soil. Relentless sun.\nAgave grows slowly here, marked by land and\nby the hands of those who know when they are mature.",
  cooked: "Cut, then cooked in heat and time. \nCrushed under stone — fibers, juice, weight.",
  ferment: "Fermenting in open air, sometimes guided, sometimes left to chance.\n\nDistilled once, then again.",
  nature: "All following & respecting the rhythm of Nature.\n\nEach expression carries its own profile — bright, citrusy, fresh, or deep, smoky, earthy, and so many more subtleties.",
};

/** "It Begins on The Ground" (Figma y 5399 → 6444 desktop, 5584 → 6858 mobile). */
export default function HomeBegins() {
  return (
    <section className="bg-brand-cream text-brand-black">
      <div className="hidden lg:block">
        <Canvas w={1512} h={1045}>
          <T as="h2" x={130} y={0} w={1270} fs={130} ls={-1.3} lh={0.8} f="display">
            It Begins
          </T>
          <T x={130} y={131} w={483} fs={100} lh={0.9} f="script" rot={-2.79}>
            on The Ground
          </T>
          <T x={130} y={277} w={489}>{copy.earth}</T>
          <T x={258} y={420} w={431} ta="right">{copy.cooked}</T>
          <T x={257} y={541} w={432} ta="right">{copy.ferment}</T>
          <T x={130} y={684} w={491}>{copy.nature}</T>
          <Pic src="/images/home/it-begins.webp" video="/videos/it-begins.mp4" alt="" x={767} y={86.5} w={618} h={772} />
          <ArrowCta href="/agave-culture" label="Learn more about Agave Culture" cx={521} y={881} />
        </Canvas>
      </div>

      <div className="lg:hidden">
        <Canvas w={393} h={1274} maxW={560}>
          <T as="h2" x={31} y={0} w={332} fs={50} ls={-0.5} lh={0.8} ta="center" f="display">
            It Begins
          </T>
          <T x={62} y={52} w={269} fs={50} lh={0.9} ta="center" f="script" rot={-3.56} tf="skewX(-9.82deg) scaleY(0.99)">
            on The Ground
          </T>
          <T x={33} y={137} w={260} fs={14} lh={1.4}>{copy.earth}</T>
          <T x={100} y={287} w={260} fs={14} lh={1.4} ta="right">{copy.cooked}</T>
          <T x={100} y={397} w={260} fs={14} lh={1.4} ta="right">{copy.ferment}</T>
          <T x={33} y={527} w={260} fs={14} lh={1.4}>{copy.nature}</T>
          <Pic src="/images/home/it-begins.webp" video="/videos/it-begins.mp4" x={-1} y={697} w={360} h={450} />
          <ArrowCta href="/agave-culture" label="Learn more about Agave Culture" cx={197} y={1177} fs={14} canvasW={393} />
        </Canvas>
      </div>
    </section>
  );
}
