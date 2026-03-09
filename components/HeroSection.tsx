"use client";

import {
  ArrowRight,
  Play,
  Star,
  Target,
  Crown,
  Brain,
  Headphones,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { DotGrid } from "@/components/ui/DotGrid";
import { ShimmerLine } from "@/components/ui/ShimmerLine";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { GradientText } from "@/components/ui/GradientText";

/* ─── Data ───────────────────────────────────────────────────────────────── */

const TRUSTED = [
  { name: "Anxiety Relief", Icon: Brain },
  { name: "Deep Sleep", Icon: Sparkles },
  { name: "Confidence", Icon: TrendingUp },
  { name: "Stress & Burnout", Icon: Target },
  { name: "Focus & Clarity", Icon: Headphones },
  { name: "Phobia Relief", Icon: Crown },
];

const AVATAR_COLORS = ["#7a5ae6", "#e64a87", "#5e43c7", "#a78bfa"];
const AVATAR_LABELS = ["A", "B", "C", "D"];

/* ─── StatItem ───────────────────────────────────────────────────────────── */

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center">
      <span className="text-xl font-bold text-white sm:text-2xl">{value}</span>
      <span className="text-[10px] uppercase tracking-wider font-medium mt-0.5 text-white/45">
        {label}
      </span>
    </div>
  );
}

/* ─── StatsCard ──────────────────────────────────────────────────────────── */

function StatsCard() {
  return (
    <div
      data-aos="fade-left"
      data-aos-delay="200"
      className="relative overflow-hidden rounded-3xl p-8 card-accent backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.40)]"
    >
      {/* Inner glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 h-56 w-56 rounded-full blur-3xl bg-accent/12 pointer-events-none" />

      <div className="relative z-10">
        {/* Top metric */}
        <div className="flex items-center gap-4 mb-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 border border-accent/30">
            <Target className="h-6 w-6 text-(--color-accent)" />
          </div>
          <div>
            <div className="text-3xl font-bold tracking-tight text-white">1M+</div>
            <div className="text-sm text-white/50">Sessions Played</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-2.5 mb-7">
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Listener Satisfaction</span>
            <span className="text-white font-medium">94%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
            <div className="h-full w-[94%] rounded-full gradient-brand-r" />
          </div>
        </div>

        <div className="h-px w-full bg-accent/18 mb-6" />

        {/* Mini stats */}
        <div className="grid grid-cols-3 gap-4 text-center mb-7">
          <StatItem value="4.9★" label="Rating" />
          <div className="w-px h-full mx-auto bg-white/10" />
          <StatItem value="50k+" label="Users" />
          <div className="w-px h-full mx-auto bg-white/10" />
          <StatItem value="40+" label="Topics" />
        </div>

        {/* Status pills */}
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide glass-surface-sm text-white/70">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            LIVE NOW
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide glass-surface-sm text-white/70">
            <Crown className="w-3 h-3 text-yellow-400" />
            CLINICIAN-LED
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TrustedByMarquee ───────────────────────────────────────────────────── */

function TrustedByMarquee() {
  return (
    <div
      data-aos="fade-left"
      data-aos-delay="400"
      className="relative overflow-hidden rounded-3xl py-7 card-accent backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.40)]"
    >
      <h3 className="mb-5 px-7 text-sm font-medium text-white/45">
        Sessions across every area of life
      </h3>

      <div className="relative flex overflow-hidden mask-fade-x-wide">
        <div className="animate-marquee flex gap-10 whitespace-nowrap px-4">
          {[...TRUSTED, ...TRUSTED, ...TRUSTED].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 transition-all cursor-default opacity-55 hover:opacity-100"
            >
              <item.Icon className="h-5 w-5 text-(--color-accent)" />
              <span className="text-sm font-semibold text-white tracking-tight">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── HeroSection ────────────────────────────────────────────────────────── */

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden bg-(--color-bg-primary)"
      aria-label="Hero"
    >
      {/* Gradient orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-48 -left-24 w-176 h-176 rounded-full blur-[140px] bg-accent/20" />
        <div className="absolute -top-16 right-0 w-lg h-128 rounded-full blur-[120px] bg-cta/14" />
        <div className="absolute bottom-0 left-1/3 w-104 h-104 rounded-full blur-[100px] bg-accent-deep/18" />
      </div>

      <DotGrid className="opacity-[0.07]" />

      <ShimmerLine className="absolute inset-x-0 top-0 z-10" />

      {/* Nav */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <span className="text-xl font-bold tracking-tight text-white">
          Sub<GradientText>consciously</GradientText>
        </span>
        <a
          href="#subscribe"
          className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.97] border border-accent/40 bg-accent/12 text-(--color-accent)"
        >
          Get the App
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </nav>

      {/* Main grid */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 lg:items-start">

          {/* ── Left copy column ── */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-7 pt-4">
            <SectionBadge data-aos="fade-down" data-aos-delay="0" className="self-start backdrop-blur-md">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              #1 Hypnotherapy App
            </SectionBadge>

            <h1
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.92]"
            >
              <span className="text-white">Rewire Your</span>
              <br />
              <GradientText>Subconscious</GradientText>
              <br />
              <span className="text-white">Mind.</span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="max-w-xl text-lg leading-relaxed text-white/65"
            >
              Professional hypnotherapy sessions designed to help you overcome
              anxiety, build confidence, and unlock lasting change — on your
              schedule.
            </p>

            {/* Social proof */}
            <div data-aos="fade-up" data-aos-delay="300" className="flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {AVATAR_COLORS.map((bg, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-(--color-bg-primary) flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ backgroundColor: bg, zIndex: 4 - i }}
                  >
                    {AVATAR_LABELS[i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-cta fill-cta" />
                  ))}
                </div>
                <p className="text-xs mt-0.5 text-white/45">
                  Trusted by{" "}
                  <span className="font-semibold text-white/70">50,000+</span>{" "}
                  listeners
                </p>
              </div>
            </div>

            {/* CTA buttons */}
            <div data-aos="fade-up" data-aos-delay="400" className="flex flex-col sm:flex-row gap-4">
              <a
                href="#subscribe"
                className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(122,90,230,0.40)] active:scale-[0.97] gradient-brand"
              >
                Start Free Today
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 glass-surface-sm backdrop-blur-sm">
                <Play className="w-4 h-4 fill-current" />
                Watch Showreel
              </button>
            </div>

            <p data-aos="fade-up" data-aos-delay="500" className="text-sm text-white/35">
              Free to start · No credit card required
            </p>
          </div>

          {/* ── Right cards column ── */}
          <div className="lg:col-span-5 space-y-5 lg:mt-8">
            <StatsCard />
            <TrustedByMarquee />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-(--color-bg-primary)"
      />
    </section>
  );
}
