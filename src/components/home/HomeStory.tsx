import { ArrowCta, Canvas, Pic, T } from "@/components/ui/canvas";
import { PHOTO_WASH } from "@/lib/u";

/*
 * "Tastemakers" intro and "Our Portfolio".
 * Copy follows the 27-inch frame, which the designer marked as the final text
 * (changes there must be replicated in the 14-inch and mobile frames).
 */
const copy = {
  intro: "At Succulent Spirits & Co., we curate a portfolio of delicious agave spirits from independent producers, rooted in culture, place, and process.",
  bring: "Bringing these spirits from Mexico into the hands of those defining taste across Europe.",
  relations: "Long-standing relationships with the people behind the spirits.\n\nA portfolio showcasing unique expressions.",
  taste: "Taste what is Succulent. Come back for more.",
  select: "We select, first, guided by flavor\n\n& by terroir.",
  collection: "Our collection is an invitation to explore some of Mexico’s finest agave spirits.",
  process: "By process.\n\nWe seek distillates that have a genuine identity.\n\nCharacter. Precision. A sense of place.",
  people: "By people.\n\nAcross regions.\nAcross profiles.\nAcross expressions of agave.",
  earns: "Each bottle earns its place.\nBecause it is all about artisanal terroir.",
  worth: "Spirits worth savoring.  Spirits worth sharing.\n\nSucculent Spirits.",
};

export default function HomeStory() {
  return (
    <section className="bg-brand-cream text-brand-black">
      {/* Desktop — Figma y 916 → 3904 */}
      <div className="hidden lg:block">
        <Canvas w={1512} h={2988}>
          <T as="h2" x={-92} y={101} w={1702} fs={280} lh={0.9} ta="center" f="script" rot={-2.79}>
            Tastemakers
          </T>
          <Pic src="/images/home/tastemakers.webp" alt="" x={128} y={310} w={490} h={651} wash={PHOTO_WASH} />
          <T x={766} y={406} w={489}>{copy.intro}</T>
          <T x={896} y={549} w={489} ta="right">{copy.bring}</T>
          <T x={766} y={648} w={489}>{copy.relations}</T>
          <T x={896} y={791} w={489} ta="right">{copy.taste}</T>
          <ArrowCta href="/succulent" label="Discover our approach" r={1384} y={913} />

          <T as="h2" x={130} y={1061} w={1236} fs={130} ls={-1.3} lh={0.8} f="display">
            Our Portfolio
          </T>
          <Pic src="/images/home/portfolio-1.webp" x={686} y={1235} w={699} h={466} wash={PHOTO_WASH} />
          <T x={130} y={1331} w={489}>{copy.select}</T>
          <T x={129} y={1452} w={489} ta="right">{copy.collection}</T>
          <Pic src="/images/home/portfolio-2.webp" x={130} y={1634} w={616} h={638} crop={{ h: 103.25, top: -3.19 }} />
          <T x={869} y={1887} w={516} ta="right">{copy.process}</T>
          <Pic src="/images/home/portfolio-3.webp" x={692} y={2201} w={693} h={487} />
          <T x={130} y={2335} w={494}>{copy.people}</T>
          <T x={130} y={2545} w={490} ta="right">{copy.earns}</T>
          <T x={895} y={2800} w={490} ta="right">{copy.worth}</T>
        </Canvas>
      </div>

      {/* Mobile — Figma y 673 → 3708 */}
      <div className="lg:hidden">
        <Canvas w={393} h={3035} maxW={560}>
          <T as="h2" x={22} y={48} w={350} fs={100} lh={0.9} ta="center" f="script" rot={-2.79}>
            Tastemakers
          </T>
          <Pic src="/images/home/tastemakers.webp" x={33} y={126} w={327} h={434} wash={PHOTO_WASH} />
          <T x={36} y={590} w={258} fs={14} lh={1.4}>{copy.intro}</T>
          <T x={100} y={740} w={260} fs={14} lh={1.4} ta="right">{copy.bring}</T>
          <T x={33} y={830} w={261} fs={14} lh={1.4}>{copy.relations}</T>
          <T x={100} y={980} w={260} fs={14} lh={1.4} ta="right">{copy.taste}</T>
          <ArrowCta href="/succulent" label="Discover our approach" cx={196.5} y={1049} fs={14} canvasW={393} />

          <T as="h2" x={33} y={1147} w={327} fs={50} ls={-0.5} lh={0.8} f="display">
            Our Portfolio
          </T>
          <T x={33} y={1237} w={261} fs={14} lh={1.4}>{copy.select}</T>
          <T x={99} y={1347} w={261} fs={14} lh={1.4} ta="right">{copy.collection}</T>
          <Pic src="/images/home/portfolio-1.webp" x={-37} y={1437} w={397} h={265} wash={PHOTO_WASH} />
          <T x={99} y={1732} w={261} fs={14} lh={1.4} ta="right">{copy.process}</T>
          <Pic src="/images/home/portfolio-2.webp" x={33} y={1902} w={406} h={420} crop={{ h: 103.25, top: -3.19 }} />
          <T x={33} y={2352} w={259} fs={14} lh={1.4}>{copy.people}</T>
          <T x={100} y={2482} w={260} fs={14} lh={1.4} ta="right">{copy.earns}</T>
          <Pic src="/images/home/portfolio-3.webp" x={-47} y={2572} w={407} h={286} />
          <T x={100} y={2888} w={260} fs={14} lh={1.4} ta="right">{copy.worth}</T>
        </Canvas>
      </div>
    </section>
  );
}
