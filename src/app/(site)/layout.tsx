import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AgeGate from "@/components/AgeGate";

/** Public site chrome. The admin panel lives outside this group and has its own layout. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <AgeGate />
    </>
  );
}
