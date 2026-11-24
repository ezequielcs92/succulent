import Link from "next/link";
import { cn } from "@/lib/utils";

export function PixelArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 14"
      className={cn("h-[14px] w-[40px] shrink-0 fill-current", className)}
      shapeRendering="crispEdges"
    >
      <rect x="0" y="4" width="30" height="6" />
      <rect x="26" y="0" width="4" height="14" />
      <rect x="30" y="2" width="4" height="10" />
      <rect x="34" y="4" width="4" height="6" />
      <rect x="38" y="6" width="2" height="2" />
    </svg>
  );
}

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

/** Mono label followed by the chunky pixel arrow used across the design. */
export default function ArrowLink({ href, children, className, external }: ArrowLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-3 font-mono text-[12px] md:text-[13px] leading-none transition-colors hover:text-brand-orange",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <PixelArrow className="transition-transform group-hover:translate-x-1" />
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
