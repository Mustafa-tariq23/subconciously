interface DotGridProps {
  className?: string;
}

/** Repeating dot-grid texture overlay. Position: absolute, covers parent. */
export function DotGrid({ className = "opacity-[0.04]" }: DotGridProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 dot-grid ${className}`}
    />
  );
}
