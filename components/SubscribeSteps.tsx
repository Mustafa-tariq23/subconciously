"use client";

import { useState } from "react";
import { Download, Headphones, Sparkles, ArrowRight, Star } from "lucide-react";

/* ─── Step data ──────────────────────────────────────────────────────────── */

const STEPS = [
  {
    number: "01",
    icon: Download,
    label: "Download the App",
    headline: "Find us on iOS & Android",
    body: "Search 'Subconsciously' on the App Store or Google Play. It takes under 30 seconds to install and create your free account.",
    accent: "rgba(122,90,230,1)",
    glowColor: "rgba(122,90,230,0.22)",
    gradFrom: "#7a5ae6",
    gradTo: "#5e43c7",
  },
  {
    number: "02",
    icon: Sparkles,
    label: "Pick Your Focus",
    headline: "Choose what to work on",
    body: "Browse 50+ expert-recorded sessions by category — anxiety, sleep, confidence, habits, and more. Filter by goal or let Aaron guide you.",
    accent: "rgba(167,139,250,1)",
    glowColor: "rgba(167,139,250,0.20)",
    gradFrom: "#a78bfa",
    gradTo: "#7a5ae6",
  },
  {
    number: "03",
    icon: Headphones,
    label: "Listen & Let Go",
    headline: "Press play, close your eyes",
    body: "That's genuinely it. A 20–30 minute session is all it takes. Most listeners report feeling the shift before the session even ends.",
    accent: "rgba(230,74,135,1)",
    glowColor: "rgba(230,74,135,0.20)",
    gradFrom: "#e64a87",
    gradTo: "#cc3f77",
  },
];

/* ─── Phone screen content per step ─────────────────────────────────────── */

const SCREENS = [
  /* Step 1 — App Store rating screen */
  <div
    key="s1"
    className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-6"
  >
    <div
      className="flex h-20 w-20 items-center justify-center rounded-3xl text-4xl shadow-xl"
      style={{ background: "linear-gradient(135deg, #7a5ae6, #e64a87)" }}
    >
      <span className="text-white font-bold text-2xl">S</span>
    </div>
    <div className="text-center">
      <p className="text-lg font-bold text-white">Subconsciously</p>
      <p className="mt-1 text-xs text-white/50">Sleep · Anxiety · Confidence</p>
      <div className="mt-3 flex items-center justify-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-cta text-cta" />
        ))}
        <span className="ml-1 text-xs text-white/60">4.9 (2.1k)</span>
      </div>
    </div>
    <button
      className="w-full rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg"
      style={{ background: "linear-gradient(135deg, #7a5ae6, #e64a87)" }}
    >
      GET — Free
    </button>
    <p className="text-xs text-white/40">In-App Purchases Available</p>
  </div>,

  /* Step 2 — Category browse screen */
  <div key="s2" className="absolute inset-0 flex flex-col gap-3 p-5 pt-6">
    <p className="text-[11px] font-bold uppercase tracking-widest text-white/40">
      Choose Your Focus
    </p>
    <p className="text-base font-bold text-white">
      What would you like to work on?
    </p>
    <div className="mt-1 grid grid-cols-2 gap-2">
      {[
        { label: "Anxiety", emoji: "🌊", active: true },
        { label: "Sleep", emoji: "🌙", active: false },
        { label: "Confidence", emoji: "⚡", active: false },
        { label: "Habits", emoji: "🔁", active: false },
        { label: "Focus", emoji: "🎯", active: false },
        { label: "Grief", emoji: "🌸", active: false },
      ].map((cat) => (
        <div
          key={cat.label}
          className="flex items-center gap-2 rounded-xl px-3 py-2.5"
          style={{
            background: cat.active
              ? "linear-gradient(135deg, rgba(122,90,230,0.30), rgba(230,74,135,0.20))"
              : "rgba(255,255,255,0.05)",
            border: cat.active
              ? "1px solid rgba(122,90,230,0.50)"
              : "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <span className="text-sm">{cat.emoji}</span>
          <span
            className="text-xs font-semibold"
            style={{ color: cat.active ? "#a78bfa" : "rgba(255,255,255,0.60)" }}
          >
            {cat.label}
          </span>
        </div>
      ))}
    </div>
    <button
      className="mt-auto w-full rounded-2xl py-3 text-sm font-bold text-white"
      style={{ background: "linear-gradient(135deg, #7a5ae6, #e64a87)" }}
    >
      Find My Sessions →
    </button>
  </div>,

  /* Step 3 — Now playing screen */
  <div
    key="s3"
    className="absolute inset-0 flex flex-col items-center gap-4 p-6 pt-8"
  >
    <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
      Now Playing
    </p>

    {/* Waveform */}
    <div className="flex w-full items-center justify-center gap-0.5 h-12">
      {[
        0.3, 0.6, 0.9, 0.7, 1, 0.5, 0.8, 0.4, 0.95, 0.65, 0.35, 0.75, 1, 0.5,
        0.7, 0.4, 0.85,
      ].map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-full animate-glow-pulse"
          style={{
            height: `${h * 100}%`,
            background: "linear-gradient(to top, #7a5ae6, #e64a87)",
            animationDelay: `${i * 90}ms`,
          }}
        />
      ))}
    </div>

    <div className="text-center">
      <p className="text-base font-bold text-white">Deep Relaxation</p>
      <p className="mt-0.5 text-xs text-white/50">Deep Calm Series · 28 min</p>
    </div>

    {/* Progress */}
    <div className="w-full">
      <div className="flex justify-between text-[10px] text-white/40 mb-1.5">
        <span>09:14</span>
        <span>28:00</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/10">
        <div
          className="h-full rounded-full"
          style={{
            width: "33%",
            background: "linear-gradient(to right, #7a5ae6, #e64a87)",
          }}
        />
      </div>
    </div>

    {/* Controls */}
    <div className="flex items-center gap-7 mt-1">
      <button className="text-white/30">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M11 19l-7-7 7-7M18 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        className="flex h-14 w-14 items-center justify-center rounded-full shadow-lg"
        style={{
          background: "linear-gradient(135deg, #7a5ae6, #e64a87)",
          boxShadow: "0 0 28px rgba(122,90,230,0.40)",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className="ml-0.5 h-6 w-6 fill-white text-white"
        >
          <path d="M5 3l14 9-14 9V3z" />
        </svg>
      </button>
      <button className="text-white/30">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M13 19l7-7-7-7M6 19l7-7-7-7" />
        </svg>
      </button>
    </div>
  </div>,
];

/* ─── StepCard ───────────────────────────────────────────────────────────── */

function StepCard({
  step,
  index,
  isActive,
  onClick,
}: {
  step: (typeof STEPS)[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const Icon = step.icon;

  return (
    <button
      onClick={onClick}
      className={`group w-full text-left rounded-2xl border p-6 transition-all duration-300 ${
        isActive
          ? "border-accent/40 bg-(--color-bg-secondary)"
          : "border-(--color-divider) bg-(--color-card) hover:border-accent/20 hover:bg-(--color-card-hover)"
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Step number + icon cluster */}
        <div className="relative shrink-0">
          {/* Number tag */}
          <span
            className="absolute -top-2.5 -left-2.5 z-10 flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white"
            style={{
              background: `linear-gradient(135deg, ${step.gradFrom}, ${step.gradTo})`,
            }}
          >
            {index + 1}
          </span>
          {/* Icon container */}
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300"
            style={{
              background: isActive
                ? `linear-gradient(135deg, ${step.gradFrom}33, ${step.gradTo}22)`
                : "rgba(255,255,255,0.05)",
              border: isActive
                ? `1px solid ${step.gradFrom}55`
                : "1px solid rgba(255,255,255,0.08)",
              boxShadow: isActive ? `0 0 20px ${step.glowColor}` : "none",
            }}
          >
            <Icon
              className="h-5 w-5 transition-colors duration-300"
              style={{
                color: isActive ? step.accent : "rgba(255,255,255,0.40)",
              }}
            />
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0 pt-1">
          <p
            className="mb-1 text-[10px] font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ color: isActive ? step.accent : "rgba(255,255,255,0.35)" }}
          >
            {step.label}
          </p>
          <p
            className={`text-base font-bold leading-snug transition-colors duration-200 ${
              isActive
                ? "text-(--color-text-primary)"
                : "text-(--color-text-secondary)"
            }`}
          >
            {step.headline}
          </p>
          {/* Body — only rendered when active, using grid trick */}
          <div
            className={`grid transition-all duration-300 ease-out ${
              isActive
                ? "grid-rows-[1fr] opacity-100 mt-3"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <p className="min-h-0 overflow-hidden text-sm leading-relaxed text-(--color-text-tertiary)">
              {step.body}
            </p>
          </div>
        </div>

        {/* Active indicator arrow */}
        <ArrowRight
          className={`mt-1 h-4 w-4 shrink-0 transition-all duration-300 ${
            isActive ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
          }`}
          style={{ color: step.accent }}
        />
      </div>

      {/* Active bottom shimmer */}
      {isActive && (
        <div
          aria-hidden
          className="mt-4 h-px w-full"
          style={{
            background: `linear-gradient(to right, ${step.gradFrom}55, ${step.gradTo}33, transparent)`,
          }}
        />
      )}
    </button>
  );
}

/* ─── SubscribeSteps ─────────────────────────────────────────────────────── */

export default function SubscribeSteps() {
  // Default to the first step — will still look fine without JS
  // using simple client-side state
  const [activeStep, setActiveStep] = useState(0);

  const activeStepData = STEPS[activeStep];

  return (
    <section
      className="relative overflow-hidden py-28 sm:py-36"
      aria-labelledby="subscribe-heading"
    >
      {/* ── Background depth ─────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Centred top radial */}
        <div
          className="absolute inset-x-0 top-0 h-128"
          style={{
            background:
              "radial-gradient(ellipse at 60% 0%, rgba(230,74,135,0.16) 0%, transparent 62%)",
          }}
        />
        {/* Left violet orb */}
        <div
          className="absolute -left-32 top-1/3 h-96 w-96 rounded-full blur-[130px]"
          style={{ background: "rgba(122,90,230,0.13)" }}
        />
        {/* Bottom right pink */}
        <div
          className="absolute -right-20 bottom-0 h-80 w-80 rounded-full blur-[100px]"
          style={{ background: "rgba(230,74,135,0.10)" }}
        />
        {/* Top divider */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(230,74,135,0.25), transparent)",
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
        {/* ── Section header ──────────────────────────────────── */}
        <div data-aos="fade-up" className="mb-16 max-w-xl">
          {/* Eyebrow */}
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--color-cta)"
            style={{
              background: "rgba(230,74,135,0.09)",
              border: "1px solid rgba(230,74,135,0.30)",
            }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-cta) opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-(--color-cta)" />
            </span>
            Getting Started
          </div>

          <h2
            id="subscribe-heading"
            className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl"
          >
            <span className="text-(--color-text-primary)">Up and running</span>
            <br />
            <span className="bg-linear-to-r from-(--color-cta) via-[#f472b6] to-(--color-accent) bg-clip-text text-transparent">
              in three steps.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-(--color-text-secondary)">
            No therapist visit required. No waiting list. Just download, choose
            your focus, and let Aaron guide you.
          </p>
        </div>

        {/* ── Main 5/7 grid ───────────────────────────────────── */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Steps column — 5 cols */}
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {STEPS.map((step, i) => (
              <StepCard
                key={step.number}
                step={step}
                index={i}
                isActive={activeStep === i}
                onClick={() => setActiveStep(i)}
              />
            ))}

            {/* CTA row */}
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_var(--color-cta-glow)] active:scale-[0.97]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-accent), var(--color-cta))",
                }}
              >
                Download Free
                <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-sm text-(--color-text-tertiary)">
                iOS &amp; Android · No card needed
              </p>
            </div>
          </div>

          {/* Phone visual — 7 cols */}
          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="flex justify-center lg:col-span-7 lg:justify-end"
          >
            <div className="relative w-72 sm:w-80">
              {/* Ambient glow behind phone */}
              <div
                aria-hidden
                className="absolute inset-0 scale-110 rounded-[4rem] blur-3xl transition-all duration-700"
                style={{
                  background: `linear-gradient(135deg, ${activeStepData.gradFrom}44, ${activeStepData.gradTo}33)`,
                }}
              />

              {/* Outer gradient border */}
              <div
                className="relative rounded-[3.5rem] transition-all duration-700"
                style={{
                  padding: "1.5px",
                  background: `linear-gradient(145deg, ${activeStepData.gradFrom}aa, ${activeStepData.gradTo}77)`,
                }}
              >
                {/* Phone frame */}
                <div
                  className="relative overflow-hidden rounded-[calc(3.5rem-1.5px)]"
                  style={{
                    aspectRatio: "9/19",
                    background: "var(--color-bg-secondary)",
                  }}
                >
                  {/* Notch */}
                  <div className="absolute top-4 left-1/2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-(--color-bg-primary)" />

                  {/* Screen content — cross-fades between steps */}
                  <div className="absolute inset-0 pt-12">
                    {SCREENS.map((screen, i) => (
                      <div
                        key={i}
                        className="absolute inset-0 pt-4 transition-all duration-500"
                        style={{
                          opacity: activeStep === i ? 1 : 0,
                          transform:
                            activeStep === i
                              ? "translateY(0)"
                              : "translateY(8px)",
                          pointerEvents: activeStep === i ? "auto" : "none",
                        }}
                      >
                        {screen}
                      </div>
                    ))}
                  </div>

                  {/* Interior top shimmer */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px"
                    style={{
                      background: `linear-gradient(to right, transparent, ${activeStepData.gradFrom}99, transparent)`,
                    }}
                  />

                  {/* Bottom screen fade */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                    style={{
                      background:
                        "linear-gradient(to top, var(--color-bg-secondary), transparent)",
                    }}
                  />
                </div>
              </div>

              {/* Step indicator dots */}
              <div className="mt-6 flex items-center justify-center gap-2">
                {STEPS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    aria-label={`Step ${i + 1}`}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: activeStep === i ? "24px" : "8px",
                      height: "8px",
                      background:
                        activeStep === i
                          ? `linear-gradient(to right, ${s.gradFrom}, ${s.gradTo})`
                          : "rgba(255,255,255,0.20)",
                    }}
                  />
                ))}
              </div>

              {/* Floating "Free Forever" badge */}
              <div
                className="absolute -left-6 top-16 animate-float rounded-2xl px-4 py-3 backdrop-blur-md"
                style={{
                  background: "rgba(20,10,38,0.88)",
                  border: "1px solid rgba(122,90,230,0.35)",
                  boxShadow: "0 8px 32px rgba(122,90,230,0.18)",
                  animationDelay: "0.5s",
                }}
              >
                <p className="text-xs font-bold text-white">✨ Free to Start</p>
                <p className="text-[10px] text-white/50">
                  No credit card needed
                </p>
              </div>

              {/* Floating "Results" badge */}
              <div
                className="absolute -right-6 bottom-24 animate-float rounded-2xl px-4 py-3 backdrop-blur-md"
                style={{
                  background: "rgba(20,10,38,0.88)",
                  border: "1px solid rgba(230,74,135,0.30)",
                  boxShadow: "0 8px 32px rgba(230,74,135,0.14)",
                  animationDelay: "1.8s",
                }}
              >
                <p className="text-xs font-bold text-white">94% see results</p>
                <p className="text-[10px] text-white/50">within 4 weeks</p>
              </div>
            </div>
          </div>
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
