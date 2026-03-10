"use client";

import { Star, ArrowRight } from "lucide-react";
import { DotGrid } from "@/components/ui/DotGrid";
import { ShimmerLine } from "@/components/ui/ShimmerLine";
import { SectionBadge } from "@/components/ui/SectionBadge";
import {
  type Testimonial,
  TESTIMONIAL_ROW_A,
  TESTIMONIAL_ROW_B,
  TESTIMONIAL_ACCENT_A,
  TESTIMONIAL_ACCENT_B,
  TESTIMONIAL_STATS,
} from "@/lib/constants";

/* ─── TestimonialCard ────────────────────────────────────────────────────── */

function TestimonialCard({
  item,
  accent = false,
}: {
  item: Testimonial;
  accent?: boolean;
}) {
  const inner = (
    <div
      className={`relative h-full overflow-hidden p-5 backdrop-blur-sm ${
        accent
          ? "rounded-[calc(1rem-1px)] border-0 bg-(--color-bg-secondary)"
          : "rounded-2xl border border-(--color-divider) bg-(--color-card)"
      }`}
    >
      <ShimmerLine className="absolute inset-x-0 top-0" />

      {/* Ambient glow blob (accent cards only) */}
      {accent && (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full blur-3xl bg-accent/18"
        />
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute -top-1 right-3 select-none font-serif text-8xl leading-none text-accent/13"
      >
        &ldquo;
      </div>

      {/* Stars + category tag */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="h-3 w-3 fill-(--color-cta) text-(--color-cta)"
            />
          ))}
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${item.tagClass}`}
        >
          {item.tag}
        </span>
      </div>

      {/* Quote body */}
      <p className="relative z-10 mb-4 text-sm leading-relaxed text-(--color-text-secondary)">
        &ldquo;{item.quote}&rdquo;
      </p>

      {/* Avatar + attribution */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-(--color-avatar-halo)"
          style={{ background: item.avatarGradient }}
        >
          {item.avatar}
        </div>
        <div>
          <p className="mb-0.5 text-[13px] font-semibold leading-none text-(--color-text-primary)">
            {item.name}
          </p>
          <p className="text-[10px] text-(--color-text-tertiary)">
            {item.detail}
          </p>
        </div>
      </div>
    </div>
  );

  /* Gradient-border wrapper for accent cards */
  if (accent) {
    return (
      <div className="mx-3 w-72 shrink-0 rounded-2xl gradient-border-brand p-px">
        {inner}
      </div>
    );
  }

  return <div className="mx-3 w-72 shrink-0">{inner}</div>;
}

/* ─── MarqueeRow ─────────────────────────────────────────────────────────── */

function MarqueeRow({
  items,
  reverse,
  accentSet,
}: {
  items: Testimonial[];
  reverse: boolean;
  accentSet: Set<number>;
}) {
  /* Duplicate the list so the CSS translate(-50%) loop is seamless */
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden mask-fade-x">
      <div
        className={reverse ? "animate-marquee-reverse" : "animate-marquee"}
        style={{ display: "inline-flex", willChange: "transform" }}
      >
        {doubled.map((item, i) => (
          <TestimonialCard key={i} item={item} accent={accentSet.has(i)} />
        ))}
      </div>
    </div>
  );
}

/* ─── TestimonialWall ────────────────────────────────────────────────────── */

export default function TestimonialWall() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="testimonials-heading"
    >
      {/* ── Background depth ─────────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-128 [background:radial-gradient(ellipse_at_50%_0%,rgba(122,90,230,0.20)_0%,transparent_68%)]" />
        {/* Bottom-left cta orb */}
        <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-cta/10 blur-[120px]" />
        {/* Bottom-right accent orb */}
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-accent/15 blur-[100px]" />
      </div>

      <DotGrid className="opacity-[0.045]" />

      {/* ── Section header ───────────────────────────────────────── */}
      <div className="relative z-10 mx-auto mb-16 max-w-2xl px-4 text-center sm:mb-20">
        <SectionBadge data-aos="fade-down" pulse className="mb-5">
          Real Transformations
        </SectionBadge>

        {/* Headline */}
        <h2
          id="testimonials-heading"
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
        >
          <span className="text-(--color-text-primary)">50,000 Minds</span>
          <br />
          <span className="bg-linear-to-r from-(--color-accent) via-[#a78bfa] to-(--color-cta) bg-clip-text text-transparent">
            Can&apos;t Be Wrong
          </span>
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-4 text-base leading-relaxed text-(--color-text-secondary)"
        >
          Real people. Real breakthroughs. Stop managing symptoms and start
          rewiring the source.
        </p>

        {/* Stats row */}
        {/* <div className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-6">
          {TESTIMONIAL_STATS.map((s, i) => (
            <div key={s.label} className="flex items-center gap-2">
              {i > 0 && (
                <div className="hidden h-8 w-px bg-(--color-divider) sm:block" />
              )}
              <div className="px-4 text-center">
                <p className="bg-linear-to-r from-(--color-accent) to-(--color-cta) bg-clip-text font-mono text-2xl font-bold text-transparent">
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs text-(--color-text-tertiary)">
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </div> */}
      </div>

      {/* ── Marquee rows ─────────────────────────────────────────── */}
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="relative z-10 flex flex-col gap-4"
      >
        <MarqueeRow
          items={TESTIMONIAL_ROW_A}
          reverse={false}
          accentSet={TESTIMONIAL_ACCENT_A}
        />
        <MarqueeRow
          items={TESTIMONIAL_ROW_B}
          reverse={true}
          accentSet={TESTIMONIAL_ACCENT_B}
        />
      </div>

      {/* ── CTA strip ────────────────────────────────────────────── */}
      <div
        data-aos="fade-up"
        data-aos-delay="0"
        className="relative z-10 mt-16 px-4 text-center"
      >
        <ShimmerLine variant="soft" className="mx-auto mb-10 max-w-xs" />

        <p className="mb-4 text-sm text-(--color-text-tertiary)">
          Join thousands already rewiring their minds
        </p>

        <a
          href="#subscribe"
          className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_var(--color-cta-glow)] active:scale-[0.97] gradient-brand"
        >
          Start Free Today
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      {/* Bottom section fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-(--color-bg-primary)"
      />
    </section>
  );
}
