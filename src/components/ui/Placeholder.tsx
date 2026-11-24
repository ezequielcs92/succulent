import { cn } from "@/lib/utils";

interface PlaceholderProps {
  className?: string;
  /** Tailwind aspect class, e.g. "aspect-[4/5]" */
  aspect?: string;
  label?: string;
  tone?: "light" | "dark";
}

/**
 * Stand-in for photography that the client has not approved yet.
 * Swap for a real <Image> once final assets arrive.
 */
export default function Placeholder({
  className,
  aspect = "aspect-[4/3]",
  label,
  tone = "light",
}: PlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label ?? "Image placeholder"}
      className={cn(
        "relative w-full overflow-hidden",
        aspect,
        tone === "light" ? "bg-[#b9b5ab]" : "bg-[#3a3a38]",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.12) 0 2px, transparent 2px 14px)",
        }}
      />
      {label && (
        <span className="absolute bottom-2 left-3 font-mono text-[10px] uppercase tracking-wider text-brand-black/50">
          {label}
        </span>
      )}
    </div>
  );
}
