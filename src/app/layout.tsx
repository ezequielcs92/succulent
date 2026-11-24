import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AgeGate, { ageGateBootScript } from "@/components/AgeGate";

export const metadata: Metadata = {
  title: "Succulent Spirits & Co. | Purveyors of The Good Stuff",
  description:
    "Curated agave spirits. Rooted in land and people. Crafted with patience, culture, and taste. This is the good stuff.",
  icons: {
    icon: [
      { url: "/logo-symbol.png?v=1", type: "image/png" },
      { url: "/favicon.ico?v=1", type: "image/x-icon" },
    ],
    apple: "/logo-symbol.png?v=1",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ageGateBootScript }} />
      </head>
      <body className="antialiased selection:bg-brand-orange selection:text-brand-cream">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AgeGate />
      </body>
    </html>
  );
}
