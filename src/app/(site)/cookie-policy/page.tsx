import type { Metadata } from "next";
import ComingSoon from "@/components/sections/ComingSoon";

export const metadata: Metadata = { title: "Cookie Policy | Succulent Spirits & Co." };

export default function Page() {
  return <ComingSoon title="Cookie Policy" />;
}
