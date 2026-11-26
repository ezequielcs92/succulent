import type { Metadata } from "next";
import ComingSoon from "@/components/sections/ComingSoon";

export const metadata: Metadata = { title: "Agave Culture | Succulent Spirits & Co." };

export default function Page() {
  return <ComingSoon title="Agave Culture" />;
}
