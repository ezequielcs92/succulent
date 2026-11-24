import ArrowLink from "@/components/ui/ArrowLink";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center bg-brand-cream px-6 pt-24 text-center text-brand-black">
      <h1 className="text-[clamp(44px,8vw,112px)] font-black leading-[0.86]">{title}</h1>
      <p className="mt-6 font-mono text-[12px]">This page is coming soon.</p>
      <div className="mt-8">
        <ArrowLink href="/">Back to home</ArrowLink>
      </div>
    </section>
  );
}
