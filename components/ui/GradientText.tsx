interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
}

/** Inline violet→lavender→pink gradient text. */
export function GradientText({ children, className = "" }: GradientTextProps) {
  return <span className={`gradient-brand-text ${className}`}>{children}</span>;
}
