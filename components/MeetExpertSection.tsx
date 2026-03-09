"use client";

import { Award, BookOpen, Users, Zap, ShieldCheck, Play } from "lucide-react";

/* ─── Credential tiles ───────────────────────────────────────────────────── */

const CREDENTIALS = [
  {
    icon: Award,
    label: "Board Certified CHt",
    sub: "GHR · GHSC registered",
    glow: "rgba(122,90,230,0.18)",
  },
  {
    icon: BookOpen,
    label: "20+ Years Clinical Practice",
    sub: "Private & NHS-adjacent sector",
    glow: "rgba(230,74,135,0.14)",
  },
  {
    icon: Users,
    label: "50,000+ Lives Changed",
    sub: "Across 60+ countries",
    glow: "rgba(122,90,230,0.18)",
  },
  {
    icon: Zap,
    label: "Rapid Change Specialist",
    sub: "Anxiety · Phobia · Habit",
    glow: "rgba(230,74,135,0.14)",
  },
];

/* ─── Pull-quotes ────────────────────────────────────────────────────────── */

const PULL_QUOTES = [
  {
    text: "His sessions don't just relax you — they fundamentally shift how you think.",
    source: "The Times",
  },
  {
    text: "Aaron is one of the most gifted practitioners working in this field today.",
    source: "BBC Radio 4",
  },
];

/* ─── MeetExpertSection ──────────────────────────────────────────────────── */

export default function MeetExpertSection() {
  return (
    <section
      className="relative overflow-hidden py-28 sm:py-36"
      aria-labelledby="meet-expert-heading"
    >
      {/* ── Background depth ─────────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Left violet wash — follows portrait column */}
        <div
          className="absolute -left-32 top-0 h-full w-1/2"
          style={{
            background:
              "radial-gradient(ellipse at 0% 50%, rgba(122,90,230,0.16) 0%, transparent 65%)",
          }}
        />
        {/* Right pink warmth */}
        <div
          className="absolute -right-16 bottom-0 h-96 w-96 rounded-full blur-[130px]"
          style={{ background: "rgba(230,74,135,0.10)" }}
        />
        {/* Top divider glow */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(122,90,230,0.30), transparent)",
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

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── Asymmetric 5 / 7 grid ────────────────────────────── */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* ── Portrait column (5 cols) ──────────────────────── */}
          <div
            data-aos="fade-right"
            data-aos-delay="0"
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            {/* Portrait card */}
            <div className="relative">
              {/* Ambient behind-card glow */}
              <div
                aria-hidden
                className="absolute inset-0 scale-110 rounded-3xl blur-3xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(122,90,230,0.25), rgba(230,74,135,0.18))",
                }}
              />

              {/* Gradient border wrapper */}
              <div
                className="relative rounded-3xl"
                style={{
                  padding: "1.5px",
                  background:
                    "linear-gradient(145deg, rgba(122,90,230,0.65) 0%, rgba(94,67,199,0.4) 50%, rgba(230,74,135,0.55) 100%)",
                }}
              >
                <div
                  className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)]"
                  style={{
                    aspectRatio: "4/5",
                    background: "var(--color-bg-secondary)",
                  }}
                >
                  {/* Interior radial glow */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 35% 25%, rgba(122,90,230,0.22) 0%, transparent 55%), radial-gradient(ellipse at 75% 80%, rgba(230,74,135,0.14) 0%, transparent 50%)",
                    }}
                  />

                  {/* Subtle grid line decoration */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
                      backgroundSize: "48px 48px",
                    }}
                  />

                  {/* Background "A" watermark */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
                  >
                    <span
                      className="font-bold leading-none"
                      style={{
                        fontSize: "320px",
                        background:
                          "linear-gradient(135deg, rgba(122,90,230,0.08), rgba(230,74,135,0.06))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      A
                    </span>
                  </div>

                  {/* Central avatar circle */}
                  <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2">
                    <div
                      className="flex h-36 w-36 items-center justify-center rounded-full text-5xl font-bold text-white shadow-2xl ring-4 ring-white/10"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                        boxShadow:
                          "0 0 60px rgba(122,90,230,0.35), 0 0 120px rgba(230,74,135,0.15)",
                      }}
                    >
                      A
                    </div>
                    {/* Halo rings */}
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        margin: "-12px",
                        border: "1px solid rgba(122,90,230,0.25)",
                      }}
                    />
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        margin: "-26px",
                        border: "1px solid rgba(122,90,230,0.12)",
                      }}
                    />
                  </div>

                  {/* Name card at bottom */}
                  <div
                    className="absolute inset-x-0 bottom-0 p-5"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(36,22,62,0.97) 0%, rgba(36,22,62,0.7) 65%, transparent 100%)",
                    }}
                  >
                    <p className="text-xl font-bold text-(--color-text-primary)">
                      Aaron Surtees
                    </p>
                    <p className="mt-0.5 text-sm text-(--color-text-tertiary)">
                      Director · City Hypnosis, London
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {[
                        "GHR Registered",
                        "GHSC Certified",
                        "25yr Practice",
                      ].map((b) => (
                        <span
                          key={b}
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                          style={{
                            background: "rgba(122,90,230,0.18)",
                            color: "rgba(167,139,250,1)",
                            border: "1px solid rgba(122,90,230,0.25)",
                          }}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Top shimmer */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px"
                    style={{
                      background:
                        "linear-gradient(to right, transparent, rgba(167,139,250,0.6), transparent)",
                    }}
                  />
                </div>
              </div>

              {/* ── Floating "Verified" badge ─────────────────── */}
              <div
                className="absolute -right-4 -top-4 flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 backdrop-blur-md sm:-right-5"
                style={{
                  background: "rgba(20,10,38,0.85)",
                  border: "1px solid rgba(122,90,230,0.35)",
                  boxShadow: "0 8px 32px rgba(122,90,230,0.20)",
                }}
              >
                <ShieldCheck className="h-4 w-4 text-(--color-accent)" />
                <span className="text-xs font-semibold text-(--color-text-primary)">
                  Verified Expert
                </span>
              </div>

              {/* ── Floating audio badge ──────────────────────── */}
              <div
                className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md animate-float sm:-left-5"
                style={{
                  background: "rgba(20,10,38,0.85)",
                  border: "1px solid rgba(230,74,135,0.30)",
                  boxShadow: "0 8px 32px rgba(230,74,135,0.15)",
                  animationDelay: "1.2s",
                }}
              >
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                  }}
                >
                  <Play className="h-3 w-3 fill-white text-white ml-0.5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-(--color-text-primary)">
                    Featured on BBC Radio
                  </p>
                  <p className="text-[10px] text-(--color-text-tertiary)">
                    & The Times
                  </p>
                </div>
              </div>
            </div>

            {/* ── Credential tiles grid ─────────────────────── */}
            <div className="mt-14 grid grid-cols-2 gap-3">
              {CREDENTIALS.map((c) => (
                <div
                  key={c.label}
                  className="group relative overflow-hidden rounded-2xl border border-(--color-divider) bg-(--color-card) p-5 backdrop-blur-sm transition-all duration-200 hover:border-accent/30 hover:bg-(--color-card-hover) hover:-translate-y-0.5"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-4 -right-4 h-16 w-16 rounded-full blur-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                    style={{ background: c.glow }}
                  />
                  <div
                    className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{
                      background: "rgba(122,90,230,0.10)",
                      border: "1px solid rgba(122,90,230,0.20)",
                    }}
                  >
                    <c.icon className="h-4 w-4 text-(--color-accent)" />
                  </div>
                  <p className="text-xs font-semibold leading-snug text-(--color-text-primary)">
                    {c.label}
                  </p>
                  <p className="mt-1 text-[10px] text-(--color-text-tertiary)">
                    {c.sub}
                  </p>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(to right, transparent, rgba(122,90,230,0.40), transparent)",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── Bio column (7 cols) ───────────────────────────── */}
          <div
            data-aos="fade-left"
            data-aos-delay="150"
            className="lg:col-span-7 lg:pt-4"
          >
            {/* Eyebrow badge */}
            <div
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-cta/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--color-cta)"
              style={{ background: "rgba(230,74,135,0.09)" }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-cta) opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-(--color-cta)" />
              </span>
              Your Guide
            </div>

            {/* Headline */}
            <h2
              id="meet-expert-heading"
              className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl"
            >
              <span className="text-(--color-text-primary)">Meet </span>
              <span className="bg-linear-to-r from-(--color-accent) via-[#a78bfa] to-(--color-cta) bg-clip-text text-transparent">
                Aaron Surtees
              </span>
            </h2>

            {/* Role line */}
            <p className="mt-4 text-lg font-medium text-(--color-text-tertiary)">
              Director · City Hypnosis, London · 25 years of clinical practice
            </p>

            {/* Gradient divider */}
            <div
              className="my-8 h-px"
              style={{
                background:
                  "linear-gradient(to right, rgba(122,90,230,0.40), rgba(230,74,135,0.20), transparent)",
              }}
            />

            {/* Bio paragraphs — generous leading */}
            <div className="space-y-6 text-lg leading-[1.8] text-(--color-text-secondary)">
              <p>
                Aaron Surtees is one of the UK&rsquo;s most sought-after
                clinical hypnotherapists — trusted by CEOs, professional
                athletes, and everyday people who&rsquo;ve decided that simply
                managing symptoms is no longer enough.
              </p>
              <p>
                With 25 years of private clinical practice and a reputation that
                earned him features on BBC Radio and in The Times, Aaron
                developed a method that makes deep subconscious change fast,
                accessible, and lasting — without a waiting list or a London
                postcode.
              </p>
              <p>
                Subconsciously is the distillation of everything he&rsquo;s
                learned across 50,000+ client sessions, brought directly to your
                ears — wherever you are in the world, whenever you need it.
              </p>
            </div>

            {/* Pull quotes */}
            <div
              data-aos="fade-up"
              data-aos-delay="0"
              className="mt-10 space-y-4"
            >
              {PULL_QUOTES.map((q) => (
                <div
                  key={q.source}
                  className="relative overflow-hidden rounded-2xl border border-(--color-divider) bg-(--color-card) px-6 py-5"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                    style={{
                      background:
                        "linear-gradient(to bottom, var(--color-accent), var(--color-cta))",
                    }}
                  />
                  <p className="text-base leading-relaxed text-(--color-text-secondary) italic">
                    &ldquo;{q.text}&rdquo;
                  </p>
                  <p className="mt-2.5 text-xs font-semibold uppercase tracking-widest text-(--color-text-tertiary)">
                    — {q.source}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA strip */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-10 flex flex-col gap-4 rounded-2xl border border-(--color-divider) bg-(--color-card) p-6 sm:flex-row sm:items-center"
            >
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                }}
              >
                <Award className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-(--color-text-primary)">
                  Try your first session free
                </p>
                <p className="mt-0.5 text-sm text-(--color-text-tertiary)">
                  No credit card required · Cancel anytime
                </p>
              </div>
              <a
                href="#subscribe"
                className="shrink-0 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_var(--color-cta-glow)] active:scale-[0.97]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                }}
              >
                Start Free
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-(--color-bg-primary)"
      />
    </section>
  );
}
