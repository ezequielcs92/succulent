import HomeHero from "@/components/home/HomeHero";
import HomeStory from "@/components/home/HomeStory";
import HomePour from "@/components/home/HomePour";
import HomeBegins from "@/components/home/HomeBegins";
import CtaBand from "@/components/sections/CtaBand";
import { getProducts } from "@/lib/content";

// refreshed on demand when the panel saves; the hour is only a safety net
export const revalidate = 3600;

export default async function Home() {
  const products = await getProducts();
  return (
    <>
      <HomeHero />
      <HomeStory />
      <HomePour products={products} />
      <HomeBegins />
      <CtaBand
        image="/images/home/cta.webp"
        video="/videos/home-cta.mp4"
        // Figma lays a 40% black layer over this video so the copy reads (measured on its render)
        tint={0.4}
        texts={{
          a: "Looking to bring The Good Stuff into your selection?",
          b: "We work with partners across Europe who care about what they pour.",
          c: "Bars. Restaurants. \nDistributors. Friends.",
        }}
        desktop={{ a: { x: 127, y: 213, w: 363 }, b: { x: 238, y: 312, w: 378 }, c: { x: 1021, y: 453, w: 365 }, cta: { cx: 245, y: 449 } }}
        mobile={{ a: { x: 33, y: 41, w: 261 }, b: { x: 100, y: 231, w: 260 }, c: { x: 30, y: 441, w: 330 }, cta: { cx: 197, y: 581 } }}
      />
    </>
  );
}
