"use client";

import { ArrowRight, Play, Star } from "lucide-react";

/* ─── StoreBadge ─────────────────────────────────────────────────────────── */

function StoreBadge({
  store,
  rating,
  reviews,
}: {
  store: "apple" | "google";
  rating: string;
  reviews: string;
}) {
  const isApple = store === "apple";
  return (
    <a
      href="#"
      aria-label={
        isApple ? "Download on the App Store" : "Get it on Google Play"
      }
      className="group flex items-center gap-3 rounded-2xl border border-(--color-divider) bg-(--color-card) backdrop-blur-sm px-4 py-3 hover:border-accent/40 hover:bg-(--color-card-hover) hover:-translate-y-0.5 hover:shadow-[0_8px_32px_var(--color-cta-glow)] active:scale-[0.97] transition-all duration-200"
    >
      {isApple ? (
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 shrink-0"
          fill="currentColor"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
      ) : (
        <Play />
      )}
      <div className="flex flex-col leading-none">
        <span className="text-[10px] font-medium text-(--color-text-tertiary) uppercase tracking-wider mb-0.5">
          {isApple ? "Download on the" : "Get it on"}
        </span>
        <span className="text-sm font-semibold text-(--color-text-primary)">
          {isApple ? "App Store" : "Google Play"}
        </span>
        <div className="flex items-center gap-1 mt-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-2.5 h-2.5 text-(--color-cta) fill-(--color-cta)"
              />
            ))}
          </div>
          <span className="text-[10px] text-(--color-text-tertiary)">
            {rating} ({reviews})
          </span>
        </div>
      </div>
    </a>
  );
}

/* ─── FloatingBadge ──────────────────────────────────────────────────────── */

function FloatingBadge({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={style}
      className={`absolute backdrop-blur-md rounded-2xl border border-(--color-divider) bg-(--color-card) px-4 py-3 shadow-xl animate-float ${className}`}
    >
      {children}
    </div>
  );
}

/* ─── HeroSection ────────────────────────────────────────────────────────── */

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden hero-mesh"
      aria-label="Hero"
    >
      {/* Gradient orbs */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute -top-48 -left-24 w-175 h-175 rounded-full bg-accent/20 blur-[140px]" />
        <div className="absolute -top-16 right-0 w-125 h-125 rounded-full bg-cta/14 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-100 h-100 rounded-full bg-accent-deep/18 blur-[100px]" />
      </div>

      {/* Dot grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top shimmer line */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent"
      />

      {/* Nav */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <span className="text-xl font-bold tracking-tight text-(--color-text-primary)">
          Sub
          <span className="bg-linear-to-r from-(--color-accent) to-(--color-cta) bg-clip-text text-transparent">
            consciously
          </span>
        </span>
        <a
          href="#subscribe"
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-accent/40 bg-(--color-accent-soft) px-5 py-2 text-sm font-semibold text-(--color-accent) hover:bg-accent/20 active:scale-[0.97] transition-all duration-200"
        >
          Get the App
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </nav>

      {/* Main grid */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8 lg:items-center">
          {/* ── Copy ── */}
          <div className="lg:col-span-6 xl:col-span-5">
            {/* Eyebrow badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-(--color-accent-soft) px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--color-accent) mb-6 animate-fade-up"
              style={{ animationDelay: "0ms" }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-accent) opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
              </span>
              #1 Hypnotherapy App
            </div>

            {/* Headline */}
            <h1
              className="animate-fade-up text-5xl font-bold tracking-tight leading-[1.08] sm:text-6xl lg:text-[64px]"
              style={{ animationDelay: "80ms" }}
            >
              <span className="text-(--color-text-primary)">Rewire Your</span>
              <br />
              <span className="bg-linear-to-r from-(--color-accent) via-[#a78bfa] to-(--color-cta) bg-clip-text text-transparent">
                Subconscious
              </span>
              <br />
              <span className="text-(--color-text-primary)">Mind.</span>
            </h1>

            {/* Subheadline */}
            <p
              className="mt-6 max-w-md text-lg leading-relaxed text-(--color-text-secondary) animate-fade-up"
              style={{ animationDelay: "160ms" }}
            >
              Professional hypnotherapy sessions designed to help you overcome
              anxiety, build confidence, and unlock lasting change — on your
              schedule.
            </p>

            {/* Social proof strip */}
            <div
              className="mt-6 flex items-center gap-4 animate-fade-up"
              style={{ animationDelay: "240ms" }}
            >
              <div className="flex -space-x-2.5">
                {(["#7A5AE6", "#E64A87", "#5e43c7", "#a78bfa"] as string[]).map(
                  (bg, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-(--color-bg-primary) flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ backgroundColor: bg, zIndex: 4 - i }}
                    >
                      {["A", "B", "C", "D"][i]}
                    </div>
                  ),
                )}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 text-(--color-cta) fill-(--color-cta)"
                    />
                  ))}
                </div>
                <p className="text-xs text-(--color-text-tertiary) mt-0.5">
                  Trusted by{" "}
                  <span className="text-(--color-text-secondary) font-semibold">
                    50,000+
                  </span>{" "}
                  listeners
                </p>
              </div>
            </div>

            {/* Store badges */}
            <div
              className="mt-8 flex flex-wrap gap-3 animate-fade-up"
              style={{ animationDelay: "320ms" }}
            >
              <StoreBadge store="apple" rating="4.9" reviews="2.1k" />
              <StoreBadge store="google" rating="4.8" reviews="1.8k" />
            </div>

            <p
              className="mt-6 text-sm text-(--color-text-tertiary) animate-fade-up"
              style={{ animationDelay: "400ms" }}
            >
              Free to start · No credit card required
            </p>
          </div>

          {/* ── Visual / Phone ── */}
          <div className="relative lg:col-span-6 xl:col-span-7 flex justify-center lg:ml-12">
            {/* Phone mockup */}
            <div
              className="relative w-70 sm:w-[320px] animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              {/* Ambient glow */}
              <div className="absolute inset-0 rounded-[3rem] bg-linear-to-br from-accent/30 to-cta/20 blur-3xl scale-110" />

              {/* Frame */}
              <div className="relative rounded-[3rem] border border-(--color-divider) bg-(--color-bg-secondary) shadow-[0_32px_80px_rgba(0,0,0,0.5)] overflow-hidden aspect-9/19">
                {/* Top notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-(--color-bg-primary) z-20" />

                <div className="absolute inset-0 p-5 pt-12 flex flex-col gap-4">
                  {/* Track info */}
                  <div className="text-center mt-2">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-(--color-accent)">
                      Today&apos;s Session
                    </p>
                    <h3 className="mt-1 text-base font-bold text-(--color-text-primary)">
                      Deep Relaxation
                    </h3>
                  </div>

                  {/* Waveform */}
                  <div className="flex items-center justify-center gap-0.75 h-16 px-4">
                    {[
                      0.3, 0.55, 0.8, 1, 0.7, 0.45, 0.9, 0.6, 0.35, 0.75, 1,
                      0.5, 0.65, 0.4, 0.85, 0.55, 0.3, 0.7, 0.9, 0.45,
                    ].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 rounded-full animate-glow-pulse"
                        style={{
                          height: `${h * 100}%`,
                          background:
                            "linear-gradient(to top, var(--color-accent), var(--color-cta))",
                          animationDelay: `${i * 80}ms`,
                          opacity: 0.7 + h * 0.3,
                        }}
                      />
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="mt-auto">
                    <div className="flex justify-between text-[10px] text-(--color-text-tertiary) mb-1.5">
                      <span>12:34</span>
                      <span>28:00</span>
                    </div>
                    <div className="h-1 rounded-full bg-(--color-track)">
                      <div
                        className="h-full w-[44%] rounded-full"
                        style={{
                          background:
                            "linear-gradient(to right, var(--color-accent), var(--color-cta))",
                        }}
                      />
                    </div>
                  </div>

                  {/* Playback controls */}
                  <div className="flex items-center justify-center gap-6 mt-2">
                    <button
                      aria-label="Rewind"
                      className="text-(--color-text-tertiary) hover:text-(--color-text-secondary) transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M11 19l-7-7 7-7" />
                        <path d="M18 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      aria-label="Play"
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_24px_var(--color-cta-glow)]"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 text-white ml-0.5"
                        fill="currentColor"
                      >
                        <path d="M5 3l14 9-14 9V3z" />
                      </svg>
                    </button>
                    <button
                      aria-label="Forward"
                      className="text-(--color-text-tertiary) hover:text-(--color-text-secondary) transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M13 19l7-7-7-7" />
                        <path d="M6 19l7-7-7-7" />
                      </svg>
                    </button>
                  </div>

                  {/* Session list */}
                  <div className="mt-auto space-y-2">
                    {[
                      {
                        label: "Anxiety Relief",
                        duration: "22 min",
                        active: false,
                      },
                      {
                        label: "Confidence Boost",
                        duration: "18 min",
                        active: true,
                      },
                      {
                        label: "Sleep & Calm",
                        duration: "30 min",
                        active: false,
                      },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 ${
                          s.active
                            ? "border border-accent/40 bg-(--color-accent-soft)"
                            : "border border-(--color-divider) bg-(--color-card)"
                        }`}
                      >
                        <span
                          className={`text-[11px] font-medium ${
                            s.active
                              ? "text-(--color-accent)"
                              : "text-(--color-text-secondary)"
                          }`}
                        >
                          {s.label}
                        </span>
                        <span className="text-[10px] text-(--color-text-tertiary)">
                          {s.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Screen shimmer */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-accent/8 to-transparent" />
              </div>
            </div>

            {/* Floating badge — users */}
            <FloatingBadge
              className="-left-4 top-12 sm:left-0"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                  >
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-(--color-text-primary)">
                    50k+ Users
                  </p>
                  <p className="text-xs text-(--color-text-tertiary)">
                    Life transformed
                  </p>
                </div>
              </div>
            </FloatingBadge>

            {/* Floating badge — rating */}
            <FloatingBadge
              className="-right-4 top-1/3 sm:right-0"
              style={{ animationDelay: "0.9s" }}
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 text-(--color-cta) fill-(--color-cta)"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-(--color-text-primary)">
                  4.9
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-(--color-text-tertiary)">
                App Store rating
              </p>
            </FloatingBadge>

            {/* Floating badge — live sessions */}
            <FloatingBadge
              className="-left-2 bottom-20 sm:left-4"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-60" />
                </div>
                <p className="text-xs text-(--color-text-secondary)">
                  <span className="font-semibold text-(--color-text-primary)">
                    234
                  </span>{" "}
                  sessions today
                </p>
              </div>
            </FloatingBadge>
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-(--color-bg-primary)"
      />
    </section>
  );
}
