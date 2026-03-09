"use client";

import { useState } from "react";
import { ArrowRight, Zap, Moon, Brain, Search, X } from "lucide-react";

/* ─── Issue weights ──────────────────────────────────────────────────────── */
// 3 = featured (large gradient pill)
// 2 = common  (medium tinted pill)
// 1 = standard (small ghost pill)

const ISSUES: { label: string; weight: 1 | 2 | 3 }[] = [
  { label: "Addiction & Habits", weight: 2 },
  { label: "Anger Management", weight: 1 },
  { label: "Anxiety & Panic", weight: 3 },
  { label: "Binge Eating", weight: 2 },
  { label: "Body Image", weight: 2 },
  { label: "Chronic Pain", weight: 1 },
  { label: "Compulsive Behaviours", weight: 2 },
  { label: "Confidence", weight: 3 },
  { label: "Depression", weight: 3 },
  { label: "Driving Anxiety", weight: 1 },
  { label: "Emotional Eating", weight: 2 },
  { label: "Exam Nerves", weight: 2 },
  { label: "Fear of Flying", weight: 2 },
  { label: "Fear of Rejection", weight: 2 },
  { label: "Focus & ADHD", weight: 2 },
  { label: "Grief & Loss", weight: 2 },
  { label: "Guilt & Shame", weight: 1 },
  { label: "Health Anxiety", weight: 2 },
  { label: "Imposter Syndrome", weight: 2 },
  { label: "Inner Child Healing", weight: 2 },
  { label: "Insomnia", weight: 3 },
  { label: "Low Motivation", weight: 2 },
  { label: "Low Self-Worth", weight: 2 },
  { label: "Mental Fog", weight: 1 },
  { label: "Mindfulness", weight: 2 },
  { label: "Nail Biting", weight: 1 },
  { label: "Negative Thinking", weight: 2 },
  { label: "OCD Tendencies", weight: 2 },
  { label: "Overthinking", weight: 3 },
  { label: "Performance Anxiety", weight: 2 },
  { label: "Phobias", weight: 2 },
  { label: "Procrastination", weight: 2 },
  { label: "PTSD Recovery", weight: 2 },
  { label: "Relationship Anxiety", weight: 2 },
  { label: "Sadness & Grief", weight: 1 },
  { label: "Self-Sabotage", weight: 2 },
  { label: "Sleep Issues", weight: 3 },
  { label: "Social Anxiety", weight: 3 },
  { label: "Stress", weight: 3 },
  { label: "Trauma", weight: 2 },
  { label: "Weight Management", weight: 1 },
  { label: "Worry & Rumination", weight: 2 },
];

/* ─── Featured session previews ─────────────────────────────────────────── */

const FEATURED = [
  {
    title: "Deep Anxiety Release",
    category: "Anxiety & Panic",
    Icon: Zap,
    sessions: 12,
    duration: "28 min",
    listeners: "18.2k",
    gradFrom: "#7a5ae6",
    gradTo: "#5e43c7",
  },
  {
    title: "Sleep Deeply Tonight",
    category: "Sleep Issues",
    Icon: Moon,
    sessions: 9,
    duration: "32 min",
    listeners: "14.8k",
    gradFrom: "#4f46e5",
    gradTo: "#7c3aed",
  },
  {
    title: "Stop the Spiral",
    category: "Overthinking",
    Icon: Brain,
    sessions: 5,
    duration: "22 min",
    listeners: "9.4k",
    gradFrom: "#e64a87",
    gradTo: "#7a5ae6",
  },
];

const STATS = [
  { value: "40+", label: "issues addressed" },
  { value: "50k+", label: "listeners" },
  { value: "94%", label: "see results" },
];

/* ─── Tag component ──────────────────────────────────────────────────────── */

function Tag({ label, weight }: { label: string; weight: 1 | 2 | 3 }) {
  if (weight === 3) {
    return (
      <span
        className="inline-flex cursor-pointer items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
        style={{
          background:
            "linear-gradient(135deg, rgba(122,90,230,0.28), rgba(230,74,135,0.18))",
          border: "1px solid rgba(122,90,230,0.55)",
          boxShadow: "0 0 18px rgba(122,90,230,0.16)",
        }}
      >
        {label}
      </span>
    );
  }
  if (weight === 2) {
    return (
      <span
        className="inline-flex cursor-pointer items-center rounded-full px-4 py-2 text-sm text-(--color-text-secondary) transition-all duration-200 hover:text-(--color-text-primary)"
        style={{
          background: "rgba(255,255,255,0.045)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        {label}
      </span>
    );
  }
  return (
    <span
      className="inline-flex cursor-pointer items-center rounded-full px-3 py-1.5 text-xs text-(--color-text-tertiary) transition-all duration-150 hover:text-(--color-text-secondary)"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {label}
    </span>
  );
}

/* ─── FeaturedSessionCard ────────────────────────────────────────────────── */

type FeaturedItem = {
  title: string;
  category: string;
  Icon: React.ComponentType<{ className?: string }>;
  sessions: number;
  duration: string;
  listeners: string;
  gradFrom: string;
  gradTo: string;
};

function FeaturedSessionCard({
  title,
  category,
  Icon,
  sessions,
  duration,
  listeners,
  gradFrom,
  gradTo,
}: FeaturedItem) {
  return (
    <div
      className="group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] cursor-pointer"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.09)",
      }}
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
        style={{
          background: `linear-gradient(135deg, ${gradFrom}, ${gradTo})`,
          boxShadow: `0 6px 24px ${gradFrom}44`,
        }}
      >
        <Icon className="h-5 w-5 text-white" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-semibold text-(--color-text-primary) leading-tight">
          {title}
        </p>
        <p className="mt-0.5 text-xs text-(--color-text-tertiary)">
          {category} · {sessions} sessions · {duration}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span
          className="hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:inline-block"
          style={{
            background: `${gradFrom}22`,
            border: `1px solid ${gradFrom}44`,
            color: gradFrom,
          }}
        >
          {listeners}
        </span>
        <ArrowRight className="h-4 w-4 text-(--color-text-tertiary) transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-(--color-text-primary)" />
      </div>
    </div>
  );
}

/* ─── IssuesShowcase ─────────────────────────────────────────────────────── */

export default function IssuesShowcase() {
  const [query, setQuery] = useState("");

  const filtered =
    query.trim() === ""
      ? ISSUES
      : ISSUES.filter((i) =>
          i.label.toLowerCase().includes(query.toLowerCase()),
        );

  return (
    <section
      className="relative overflow-hidden py-28 sm:py-36"
      aria-labelledby="issues-heading"
    >
      {/* ── Background ───────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-(--color-bg-secondary)" />
        <div
          className="absolute inset-x-0 top-0 h-128"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, rgba(122,90,230,0.22) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute right-0 bottom-0 h-96 w-96 rounded-full blur-[120px]"
          style={{ background: "rgba(230,74,135,0.11)" }}
        />
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(122,90,230,0.40), transparent)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(122,90,230,0.20), transparent)",
          }}
        />
      </div>

      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── Header: 5 / 7 split ─────────────────────────────── */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left — headline + stats + CTA */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div
              data-aos="fade-down"
              className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--color-accent)"
              style={{
                background: "rgba(122,90,230,0.10)",
                border: "1px solid rgba(122,90,230,0.30)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ background: "var(--color-accent)" }}
              />
              What We Help With
            </div>

            <h2
              id="issues-heading"
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl"
            >
              <span className="text-(--color-text-primary)">
                Whatever&nbsp;you&apos;re
              </span>
              <br />
              <span className="text-(--color-text-primary)">carrying,</span>
              <br />
              <span className="bg-linear-to-r from-(--color-accent) via-[#c084fc] to-(--color-cta) bg-clip-text text-transparent">
                there&apos;s a session.
              </span>
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-6 text-lg leading-relaxed text-(--color-text-secondary)"
            >
              Every track targets one specific issue — no vague &ldquo;general
              wellness&rdquo;. Choose what&apos;s weighing on you and press
              play.
            </p>

            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-8 flex flex-wrap gap-6"
            >
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-(--color-text-primary)">
                    {s.value}
                  </p>
                  <p className="text-xs text-(--color-text-tertiary)">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(122,90,230,0.35)] active:scale-[0.97]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                }}
              >
                Browse All Sessions
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-sm text-(--color-text-tertiary)">
                Free to try
              </span>
            </div>
          </div>

          {/* Right — Featured session cards */}
          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="flex flex-col justify-center gap-3 lg:col-span-7"
          >
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-(--color-text-tertiary)">
              Most Listened Right Now
            </p>
            {FEATURED.map((f) => (
              <FeaturedSessionCard key={f.title} {...f} />
            ))}

            <div
              className="mt-1 flex items-center justify-between rounded-2xl px-5 py-4"
              style={{
                background: "rgba(122,90,230,0.07)",
                border: "1px solid rgba(122,90,230,0.18)",
              }}
            >
              <div className="flex -space-x-2">
                {["S", "C", "O", "P"].map((l) => (
                  <span
                    key={l}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-(--color-bg-secondary)"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(122,90,230,0.60), rgba(230,74,135,0.50))",
                    }}
                  >
                    {l}
                  </span>
                ))}
              </div>
              <p className="text-sm text-(--color-text-secondary)">
                <span className="font-semibold text-white">37 more issues</span>{" "}
                in the full library
              </p>
              <ArrowRight className="h-4 w-4 text-(--color-text-tertiary)" />
            </div>
          </div>
        </div>

        {/* ── Divider ─────────────────────────────────────────── */}
        <div
          className="my-16 h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(122,90,230,0.30), rgba(230,74,135,0.20), transparent)",
          }}
        />

        {/* ── Tag cloud ───────────────────────────────────────── */}
        <div data-aos="fade-up" data-aos-delay="100">
          {/* Row: label + search input */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-bold uppercase tracking-widest text-(--color-text-tertiary)">
              Full Issue Index
              {query.trim() !== "" && (
                <span className="ml-2 font-normal normal-case tracking-normal">
                  — {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                </span>
              )}
            </p>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-(--color-text-tertiary)" />
              <input
                type="text"
                placeholder="Search an issue…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full py-2.5 pl-10 pr-10 text-sm text-(--color-text-primary) placeholder:text-(--color-text-tertiary) outline-none transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-(--color-text-tertiary) transition-colors hover:text-(--color-text-primary)"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div
            className="relative overflow-hidden rounded-3xl p-6 sm:p-12"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{ background: "rgba(122,90,230,0.09)" }}
            />

            {filtered.length > 0 ? (
              /* mobile: fixed-height scroll box; sm+: natural wrap */
              <div
                className="relative max-h-64 overflow-y-auto sm:max-h-none sm:overflow-visible"
                style={{
                  scrollbarWidth: "thin",
                  scrollbarColor: "rgba(122,90,230,0.35) transparent",
                }}
              >
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {filtered.map((issue) => (
                    <Tag
                      key={issue.label}
                      label={issue.label}
                      weight={issue.weight}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <Search className="h-8 w-8 text-(--color-text-tertiary) opacity-40" />
                <p className="text-base font-semibold text-(--color-text-secondary)">
                  No results for &ldquo;{query}&rdquo;
                </p>
                <p className="text-sm text-(--color-text-tertiary)">
                  We may not have a session for this yet —{" "}
                  <a
                    href="mailto:hello@subconsciously.com"
                    className="font-semibold text-(--color-accent) hover:underline underline-offset-4"
                  >
                    ask Aaron to add one
                  </a>
                  .
                </p>
              </div>
            )}

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16"
              style={{
                background:
                  "linear-gradient(to right, rgba(36,22,62,0.90), transparent)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16"
              style={{
                background:
                  "linear-gradient(to left, rgba(36,22,62,0.90), transparent)",
              }}
            />
          </div>

          <p className="mt-6 text-center text-sm text-(--color-text-tertiary)">
            Don&apos;t see your concern?{" "}
            <a
              href="mailto:hello@subconsciously.com"
              className="font-semibold text-(--color-accent) hover:underline underline-offset-4 transition-colors"
            >
              Message Aaron directly
            </a>{" "}
            — new sessions are added monthly.
          </p>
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
