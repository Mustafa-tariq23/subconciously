import React from "react";

type BadgeColor = "accent" | "cta";

interface SectionBadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  pulse?: boolean;
  className?: string;
}

const COLOR_CLASSES: Record<BadgeColor, { wrapper: string; dot: string }> = {
  accent: {
    wrapper: "border-accent/30 bg-(--color-accent-soft) text-(--color-accent)",
    dot: "bg-(--color-accent)",
  },
  cta: {
    wrapper: "border-cta/30 bg-cta/[9%] text-(--color-cta)",
    dot: "bg-(--color-cta)",
  },
};

/** Eyebrow pill badge used at the top of each section. */
export function SectionBadge({
  children,
  color = "accent",
  pulse = false,
  className = "",
}: SectionBadgeProps) {
  const c = COLOR_CLASSES[color];
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${c.wrapper} ${className}`}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full ${c.dot} opacity-60`}
          />
          <span
            className={`relative inline-flex h-1.5 w-1.5 rounded-full ${c.dot}`}
          />
        </span>
      )}
      {children}
    </div>
  );
}
