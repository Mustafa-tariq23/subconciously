type ShimmerVariant = "default" | "soft" | "pink" | "accent";

const VARIANT_CLASS: Record<ShimmerVariant, string> = {
  default: "shimmer-line-x",
  soft: "shimmer-line-x-soft",
  pink: "shimmer-line-x-pink",
  accent: "shimmer-line-x-accent",
};

interface ShimmerLineProps {
  variant?: ShimmerVariant;
  className?: string;
}

/** 1px horizontal gradient divider line. */
export function ShimmerLine({
  variant = "default",
  className = "",
}: ShimmerLineProps) {
  return (
    <div aria-hidden className={`${VARIANT_CLASS[variant]} ${className}`} />
  );
}
