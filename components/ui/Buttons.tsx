import React from "react";
import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  icon?: boolean;
}

/** Full-width-on-mobile, gradient primary CTA button. Renders as <a>. */
export function PrimaryButton({
  children,
  icon = true,
  className = "",
  ...props
}: PrimaryButtonProps) {
  return (
    <a
      className={`group inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(122,90,230,0.35)] active:scale-[0.97] ${className}`}
      {...props}
    >
      {children}
      {icon && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </a>
  );
}

interface GhostButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

/** Glass ghost button variant. */
export function GhostButton({
  children,
  className = "",
  ...props
}: GhostButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full glass-surface-sm backdrop-blur-md px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 active:scale-[0.97] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
