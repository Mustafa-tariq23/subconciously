"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

/* ─── FAQ data ───────────────────────────────────────────────────────────── */

const FAQS = [
  {
    q: "What exactly is clinical hypnotherapy?",
    a: "Clinical hypnotherapy is a guided, evidence-based practice that helps you enter a deeply relaxed, focused state — a gateway to your subconscious mind. In this receptive state, unhelpful beliefs and patterns held below conscious awareness can finally be updated at their root, rather than managed on the surface.",
  },
  {
    q: "How is this different from meditation apps?",
    a: "Meditation builds awareness of your thoughts. Hypnotherapy actively rewrites the scripts driving those thoughts. It's the difference between watching a habit and dissolving it at its source. Both are valuable — but if deep change is the goal, hypnotherapy works on a different layer entirely.",
  },
  {
    q: "How many sessions until I notice something?",
    a: "Most listeners feel a meaningful shift within 1–3 sessions. Lasting transformation typically consolidates over 4–8 weeks of consistent listening. That said, many people report a turning point after a single breakthrough session — it depends on the issue and your readiness to change.",
  },
  {
    q: "Is it safe? Will I lose control?",
    a: "Completely safe. You remain aware and in full control throughout every session — you simply become very relaxed. You cannot be made to act against your will. You can pause or stop at any point. There are no side effects beyond feeling noticeably calmer afterwards.",
  },
  {
    q: "What issues does the app cover?",
    a: "The library spans anxiety, sleep, confidence, phobias, performance pressure, habit change, grief, self-worth, focus, relationships, procrastination, and more. Aaron adds new sessions monthly based on listener requests, so the catalogue continues to grow.",
  },
  {
    q: "Why audio — can this really work without an in-person session?",
    a: "The subconscious responds to voice, tone, and language — not physical proximity. Audio hypnotherapy has strong clinical backing, and because you can listen anywhere, you actually do it consistently. Consistency is what produces results; convenience is what makes consistency possible.",
  },
  {
    q: "Can I listen while falling asleep?",
    a: "Yes — and for many issues, that's actually the optimal time. The hypnagogic state (the window between waking and sleep) is one of the most receptive states for the subconscious. Aaron's sessions are specifically crafted to work in both active and passive listening modes.",
  },
  {
    q: "Do I need headphones?",
    a: "Headphones are recommended for the best experience, but not required. A quiet space matters more than the delivery method. Binaural elements in some tracks do benefit from stereo separation, so earphones will give you the full effect on those sessions.",
  },
];

/* ─── FaqItem ────────────────────────────────────────────────────────────── */

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: { q: string; a: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-300 ${
        isOpen
          ? "border-accent/40 bg-(--color-bg-secondary)"
          : "border-(--color-divider) bg-(--color-card) hover:border-accent/20 hover:bg-(--color-card-hover)"
      }`}
    >
      {/* Left accent bar */}
      <div
        className={`absolute left-0 top-5 bottom-5 w-0.5 rounded-full transition-all duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(to bottom, var(--color-accent), var(--color-cta))",
        }}
      />

      {/* Question button */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start gap-5 px-6 py-5 text-left"
      >
        {/* Number */}
        <span
          className="mt-0.5 shrink-0 font-mono text-xs font-bold tabular-nums"
          style={{
            background: isOpen
              ? "linear-gradient(135deg, var(--color-accent), var(--color-cta))"
              : "none",
            WebkitBackgroundClip: isOpen ? "text" : "unset",
            WebkitTextFillColor: isOpen
              ? "transparent"
              : "var(--color-text-tertiary)",
            color: isOpen ? "transparent" : undefined,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Question text */}
        <span
          className={`flex-1 text-base font-semibold leading-snug transition-colors duration-200 ${
            isOpen
              ? "text-(--color-text-primary)"
              : "text-(--color-text-secondary) group-hover:text-(--color-text-primary)"
          }`}
        >
          {faq.q}
        </span>

        {/* Chevron */}
        <ChevronDown
          className={`mt-0.5 h-5 w-5 shrink-0 transition-all duration-300 ${
            isOpen
              ? "rotate-180 text-(--color-accent)"
              : "text-(--color-text-tertiary) group-hover:text-(--color-text-secondary)"
          }`}
        />
      </button>

      {/* Answer — CSS grid-rows height trick */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-6 pb-6 pt-0 pl-16 text-base leading-[1.8] text-(--color-text-tertiary)">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── FaqSection ─────────────────────────────────────────────────────────── */

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const half = Math.ceil(FAQS.length / 2);
  const colA = FAQS.slice(0, half);
  const colB = FAQS.slice(half);

  return (
    <section
      className="relative overflow-hidden py-28 sm:py-36"
      aria-labelledby="faq-heading"
    >
      {/* ── Background depth ────────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top-centre radial wash */}
        <div
          className="absolute inset-x-0 top-0 h-128"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(122,90,230,0.18) 0%, transparent 65%)",
          }}
        />
        {/* Bottom violet orb */}
        <div
          className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full blur-[110px]"
          style={{ background: "rgba(122,90,230,0.12)" }}
        />
        {/* Bottom CTA orb */}
        <div
          className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full blur-[110px]"
          style={{ background: "rgba(230,74,135,0.09)" }}
        />
        {/* Top divider */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(122,90,230,0.28), transparent)",
          }}
        />
      </div>

      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* ── Section header ───────────────────────────────────── */}
        <div data-aos="fade-up" className="mb-16 text-center">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-(--color-accent-soft) px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--color-accent)">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-accent) opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
            </span>
            Got Questions
          </div>

          {/* Headline */}
          <h2
            id="faq-heading"
            className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl"
          >
            <span className="text-(--color-text-primary)">
              Everything you&rsquo;ve
            </span>
            <br />
            <span className="bg-linear-to-r from-(--color-accent) via-[#a78bfa] to-(--color-cta) bg-clip-text text-transparent">
              wondered, answered.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-(--color-text-secondary)">
            No jargon, no hedging. Here&rsquo;s what you actually want to know
            before you press play for the first time.
          </p>

          {/* Gradient divider */}
          <div
            className="mx-auto mt-10 h-px max-w-xs"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(122,90,230,0.40), transparent)",
            }}
          />
        </div>

        {/* ── FAQ list — single centred column ─────────────────── */}
        <div data-aos="fade-up" data-aos-delay="100" className="space-y-3">
          {FAQS.map((faq, i) => (
            <FaqItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* ── Still have questions strip ───────────────────────── */}
        <div
          data-aos="fade-up"
          data-aos-delay="0"
          className="mt-14 flex flex-col items-center gap-5 rounded-3xl border border-(--color-divider) bg-(--color-card) px-8 py-10 text-center sm:flex-row sm:text-left"
        >
          {/* Decorative glow disc */}
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(122,90,230,0.18), rgba(230,74,135,0.12))",
              border: "1px solid rgba(122,90,230,0.25)",
            }}
          >
            💬
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-lg font-semibold text-(--color-text-primary)">
              Still have a question?
            </p>
            <p className="mt-1 text-base text-(--color-text-secondary)">
              Reach out directly — Aaron&rsquo;s team typically replies within
              one business day.
            </p>
          </div>

          <a
            href="mailto:hello@subconsciously.com"
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_var(--color-cta-glow)] active:scale-[0.97]"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
            }}
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-(--color-bg-primary)"
      />
    </section>
  );
}
