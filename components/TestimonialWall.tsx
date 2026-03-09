"use client";

import { Star, ArrowRight } from "lucide-react";

/* ─── Types ──────────────────────────────────────────────────────────────── */

interface Testimonial {
  name: string;
  detail: string;
  quote: string;
  tag: string;
  tagClass: string;
  avatar: string;
  avatarGradient: string;
}

/* ─── Data ───────────────────────────────────────────────────────────────── */

const ROW_A: Testimonial[] = [
  {
    name: "Sarah M.",
    detail: "Anxiety relief · 3 months",
    quote:
      "I used to lie awake dreading tomorrow. Three weeks in, I sleep like I'm 12 again. I can't explain the science — I'm just endlessly grateful.",
    tag: "Sleep",
    tagClass: "text-violet-400 bg-violet-400/10",
    avatar: "SM",
    avatarGradient: "linear-gradient(135deg, #7a5ae6, #5e43c7)",
  },
  {
    name: "James R.",
    detail: "Confidence · 6 weeks",
    quote:
      "The confidence track rewired how I walk into a boardroom. My team noticed the change before I even did.",
    tag: "Confidence",
    tagClass: "text-emerald-400 bg-emerald-400/10",
    avatar: "JR",
    avatarGradient: "linear-gradient(135deg, #059669, #0d9488)",
  },
  {
    name: "Aisha T.",
    detail: "Mindset reset · 2 months",
    quote:
      "I've tried therapy, journaling, cold showers. This is the only thing that actually stuck. The change feels cellular — it came from somewhere deep.",
    tag: "Mindset",
    tagClass: "text-fuchsia-400 bg-fuchsia-400/10",
    avatar: "AT",
    avatarGradient: "linear-gradient(135deg, #a21caf, #7c3aed)",
  },
  {
    name: "Daniel K.",
    detail: "Habit change · 8 weeks",
    quote:
      "Quit a 10-year smoking habit after 6 sessions. My doctor is baffled. I could feel something shifting in real time.",
    tag: "Habit",
    tagClass: "text-amber-400 bg-amber-400/10",
    avatar: "DK",
    avatarGradient: "linear-gradient(135deg, #d97706, #b45309)",
  },
  {
    name: "Priya S.",
    detail: "Anxiety relief · 5 weeks",
    quote:
      "The subconscious really does respond to this. I didn't believe it at first. Now I recommend it to everyone I care about.",
    tag: "Anxiety",
    tagClass: "text-pink-400 bg-pink-400/10",
    avatar: "PS",
    avatarGradient: "linear-gradient(135deg, #e64a87, #cc3f77)",
  },
  {
    name: "Marcus W.",
    detail: "Anxiety · 4 weeks",
    quote:
      "Worth 10x the price. Anxiety that plagued me for years — gone in three weeks. I feel like myself for the first time in a decade.",
    tag: "Anxiety",
    tagClass: "text-pink-400 bg-pink-400/10",
    avatar: "MW",
    avatarGradient: "linear-gradient(135deg, #7a5ae6, #e64a87)",
  },
  {
    name: "Lena H.",
    detail: "Emotional healing · ongoing",
    quote:
      "I cried during my first session. Happy tears. Something deep unlocked and I haven't been the same since — in the best way possible.",
    tag: "Healing",
    tagClass: "text-rose-400 bg-rose-400/10",
    avatar: "LH",
    avatarGradient: "linear-gradient(135deg, #e11d48, #be185d)",
  },
];

const ROW_B: Testimonial[] = [
  {
    name: "Omar F.",
    detail: "Sleep anxiety · 6 weeks",
    quote:
      "I fall asleep before the session even ends. My wife says I've stopped grinding my teeth. That alone was worth every penny.",
    tag: "Sleep",
    tagClass: "text-violet-400 bg-violet-400/10",
    avatar: "OF",
    avatarGradient: "linear-gradient(135deg, #5e43c7, #7a5ae6)",
  },
  {
    name: "Clara B.",
    detail: "Self-worth · 3 months",
    quote:
      "I stopped apologising for existing. That's what this did for me. I don't have another way to describe it.",
    tag: "Confidence",
    tagClass: "text-emerald-400 bg-emerald-400/10",
    avatar: "CB",
    avatarGradient: "linear-gradient(135deg, #10b981, #059669)",
  },
  {
    name: "Reuben A.",
    detail: "Focus & productivity · 1 month",
    quote:
      "The deep focus sessions are unreal. I used to need coffee by noon. Now I put headphones on and the flow state just switches on.",
    tag: "Focus",
    tagClass: "text-sky-400 bg-sky-400/10",
    avatar: "RA",
    avatarGradient: "linear-gradient(135deg, #0284c7, #0369a1)",
  },
  {
    name: "Nadia V.",
    detail: "Phobia release · 7 weeks",
    quote:
      "I flew to Japan alone last month. First flight in 11 years. I genuinely could not have done this without Subconsciously.",
    tag: "Fear",
    tagClass: "text-amber-400 bg-amber-400/10",
    avatar: "NV",
    avatarGradient: "linear-gradient(135deg, #f59e0b, #d97706)",
  },
  {
    name: "Tom W.",
    detail: "Performance anxiety · 2 months",
    quote:
      "I'm a musician. Stage fright nearly ended my career. After 8 weeks I played to 2,000 people — completely present, zero fear.",
    tag: "Performance",
    tagClass: "text-fuchsia-400 bg-fuchsia-400/10",
    avatar: "TW",
    avatarGradient: "linear-gradient(135deg, #7c3aed, #a21caf)",
  },
  {
    name: "Elena S.",
    detail: "Self-sabotage · ongoing",
    quote:
      "I used to derail every good thing in my life. Subconsciously helped me finally see the pattern — and break it for good.",
    tag: "Mindset",
    tagClass: "text-fuchsia-400 bg-fuchsia-400/10",
    avatar: "ES",
    avatarGradient: "linear-gradient(135deg, #e64a87, #7a5ae6)",
  },
  {
    name: "Kevin L.",
    detail: "Stress relief · 5 weeks",
    quote:
      "My resting heart rate dropped 11 bpm in a month. My cardiologist asked what I changed. I said: hypnotherapy. He subscribed.",
    tag: "Stress",
    tagClass: "text-teal-400 bg-teal-400/10",
    avatar: "KL",
    avatarGradient: "linear-gradient(135deg, #0d9488, #059669)",
  },
];

/* ─── Highlighted indices (per row) so the gradient-border card lands */
/* on the same logical card in both the original + duplicate set       */
const ACCENT_A = new Set([2, 2 + ROW_A.length]);
const ACCENT_B = new Set([4, 4 + ROW_B.length]);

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
      {/* Top shimmer line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(122,90,230,0.45), transparent)",
        }}
      />

      {/* Ambient glow blob (accent cards only) */}
      {accent && (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full blur-3xl"
          style={{ background: "rgba(122,90,230,0.18)" }}
        />
      )}

      {/* Oversized decorative quote mark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1 right-3 select-none font-serif text-8xl leading-none"
        style={{ color: "rgba(122,90,230,0.13)" }}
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
      <div
        className="mx-3 w-72 shrink-0 rounded-2xl"
        style={{
          padding: "1px",
          background:
            "linear-gradient(135deg, rgba(122,90,230,0.65), rgba(230,74,135,0.4))",
        }}
      >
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
    <div
      className="overflow-hidden"
      /* Edge-fade mask for a premium fade-to-nothing effect */
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div
        className={reverse ? "animate-marquee-reverse" : "animate-marquee"}
        style={{ display: "flex", willChange: "transform" }}
      >
        {doubled.map((item, i) => (
          <TestimonialCard key={i} item={item} accent={accentSet.has(i)} />
        ))}
      </div>
    </div>
  );
}

/* ─── TestimonialWall ────────────────────────────────────────────────────── */

const STATS = [
  { value: "4.9★", label: "App Store rating" },
  { value: "50k+", label: "Active listeners" },
  { value: "94%", label: "Report real change" },
  { value: "1M+", label: "Sessions played" },
];

export default function TestimonialWall() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="testimonials-heading"
    >
      {/* ── Background depth ─────────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top radial wash */}
        <div
          className="absolute inset-x-0 top-0 h-128"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(122,90,230,0.20) 0%, transparent 68%)",
          }}
        />
        {/* Bottom-left cta orb */}
        <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-cta/10 blur-[120px]" />
        {/* Bottom-right accent orb */}
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-accent/15 blur-[100px]" />
      </div>

      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Section header ───────────────────────────────────────── */}
      <div className="relative z-10 mx-auto mb-16 max-w-2xl px-4 text-center sm:mb-20">
        {/* Eyebrow badge */}
        <div
          data-aos="fade-down"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-(--color-accent-soft) px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--color-accent)"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-accent) opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
          </span>
          Real Transformations
        </div>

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
          {STATS.map((s, i) => (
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
        <MarqueeRow items={ROW_A} reverse={false} accentSet={ACCENT_A} />
        <MarqueeRow items={ROW_B} reverse={true} accentSet={ACCENT_B} />
      </div>

      {/* ── CTA strip ────────────────────────────────────────────── */}
      <div
        data-aos="fade-up"
        data-aos-delay="0"
        className="relative z-10 mt-16 px-4 text-center"
      >
        {/* Thin divider */}
        <div
          className="mx-auto mb-10 h-px max-w-xs"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(122,90,230,0.35), transparent)",
          }}
        />

        <p className="mb-4 text-sm text-(--color-text-tertiary)">
          Join thousands already rewiring their minds
        </p>

        <a
          href="#subscribe"
          className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_var(--color-cta-glow)] active:scale-[0.97]"
          style={{
            background:
              "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
          }}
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
