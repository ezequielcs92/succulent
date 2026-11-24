import HomeHero from "@/components/home/HomeHero";
import Tastemakers from "@/components/home/Tastemakers";
import Portfolio from "@/components/home/Portfolio";
import PourIn from "@/components/home/PourIn";
import ItBegins from "@/components/home/ItBegins";
import CtaBand from "@/components/sections/CtaBand";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Tastemakers />
      <Portfolio />
      <PourIn />
      <ItBegins />
      <CtaBand
        headline={
          <>
            Looking to bring The Good Stuff
            <br />
            into your selection?
          </>
        }
        middle="We work with partners across Europe who care about what they pour."
        aside={
          <>
            Bars. Restaurants.
            <br />
            Distributors. Friends.
          </>
        }
      />
    </>
  );
}
