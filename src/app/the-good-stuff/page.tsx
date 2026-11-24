import type { Metadata } from "next";
import ComingSoon from "@/components/sections/ComingSoon";

export const metadata: Metadata = { title: "The Good Stuff | Succulent Spirits & Co." };

export default function Page() {
  return <ComingSoon title="The Good Stuff" />;
}
