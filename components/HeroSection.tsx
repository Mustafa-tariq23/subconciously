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

/* ─── Data ───────────────────────────────────────────────────────────────── */

const TRUSTED = [
  { name: "Anxiety Relief", Icon: Brain },
  { name: "Deep Sleep", Icon: Sparkles },
  { name: "Confidence", Icon: TrendingUp },
  { name: "Stress & Burnout", Icon: Target },
  { name: "Focus & Clarity", Icon: Headphones },
  { name: "Phobia Relief", Icon: Crown },
];

/* ─── StatItem ───────────────────────────────────────────────────────────── */

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center">
      <span className="text-xl font-bold text-white sm:text-2xl">{value}</span>
      <span
        className="text-[10px] uppercase tracking-wider font-medium mt-0.5"
        style={{ color: "rgba(255,255,255,0.45)" }}
      >
        {label}
      </span>
    </div>
  );
}

/* ─── HeroSection ────────────────────────────────────────────────────────── */

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#140a26" }}
      aria-label="Hero"
    >
      {/* Gradient orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-48 -left-24 w-176 h-176 rounded-full blur-[140px]"
          style={{ background: "rgba(122,90,230,0.20)" }}
        />
        <div
          className="absolute -top-16 right-0 w-lg h-128 rounded-full blur-[120px]"
          style={{ background: "rgba(230,74,135,0.14)" }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-104 h-104 rounded-full blur-[100px]"
          style={{ background: "rgba(94,67,199,0.18)" }}
        />
      </div>

      {/* Dot grid */}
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
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(122,90,230,0.5), transparent)",
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <span className="text-xl font-bold tracking-tight text-white">
          Sub
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(to right, #7a5ae6, #e64a87)",
            }}
          >
            consciously
          </span>
        </span>
        <a
          href="#subscribe"
          className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.97]"
          style={{
            border: "1px solid rgba(122,90,230,0.4)",
            background: "rgba(122,90,230,0.12)",
            color: "#7a5ae6",
          }}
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
            {/* Badge */}
            <div
              data-aos="fade-down"
              data-aos-delay="0"
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 self-start"
              style={{
                border: "1px solid rgba(255,255,255,0.10)",
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
              }}
            >
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span
                className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider"
                style={{ color: "rgba(255,255,255,0.75)" }}
              >
                #1 Hypnotherapy App
              </span>
            </div>

            {/* Headline */}
            <h1
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.92]"
            >
              <span className="text-white">Rewire Your</span>
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #7a5ae6 0%, #a78bfa 50%, #e64a87 100%)",
                }}
              >
                Subconscious
              </span>
              <br />
              <span className="text-white">Mind.</span>
            </h1>

            {/* Description */}
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="max-w-xl text-lg leading-relaxed"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              Professional hypnotherapy sessions designed to help you overcome
              anxiety, build confidence, and unlock lasting change — on your
              schedule.
            </p>

            {/* Social proof */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="flex items-center gap-4"
            >
              <div className="flex -space-x-2.5">
                {(["#7a5ae6", "#e64a87", "#5e43c7", "#a78bfa"] as string[]).map(
                  (bg, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold text-white"
                      style={{
                        backgroundColor: bg,
                        borderColor: "#140a26",
                        zIndex: 4 - i,
                      }}
                    >
                      {["A", "B", "C", "D"][i]}
                    </div>
                  ),
                )}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-cta fill-cta" />
                  ))}
                </div>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  Trusted by{" "}
                  <span
                    className="font-semibold"
                    style={{ color: "rgba(255,255,255,0.72)" }}
                  >
                    50,000+
                  </span>{" "}
                  listeners
                </p>
              </div>
            </div>

            {/* CTA buttons */}
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#subscribe"
                className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(122,90,230,0.40)] active:scale-[0.97]"
                style={{
                  background: "linear-gradient(135deg, #7a5ae6, #e64a87)",
                }}
              >
                Start Free Today
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button
                className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10"
                style={{
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Showreel
              </button>
            </div>

            <p
              data-aos="fade-up"
              data-aos-delay="500"
              className="text-sm"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              Free to start · No credit card required
            </p>
          </div>

          {/* ── Right cards column ── */}
          <div className="lg:col-span-5 space-y-5 lg:mt-8">
            {/* Stats card */}
            <div
              data-aos="fade-left"
              data-aos-delay="200"
              className="relative overflow-hidden rounded-3xl p-8"
              style={{
                border: "1px solid rgba(122,90,230,0.25)",
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 24px 64px rgba(0,0,0,0.40)",
              }}
            >
              {/* Inner glow */}
              <div
                className="absolute top-0 right-0 -mr-16 -mt-16 h-56 w-56 rounded-full blur-3xl pointer-events-none"
                style={{ background: "rgba(122,90,230,0.12)" }}
              />

              <div className="relative z-10">
                {/* Top metric */}
                <div className="flex items-center gap-4 mb-7">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      background: "rgba(122,90,230,0.15)",
                      border: "1px solid rgba(122,90,230,0.30)",
                    }}
                  >
                    <Target className="h-6 w-6" style={{ color: "#7a5ae6" }} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold tracking-tight text-white">
                      1M+
                    </div>
                    <div
                      className="text-sm"
                      style={{ color: "rgba(255,255,255,0.50)" }}
                    >
                      Sessions Played
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-2.5 mb-7">
                  <div className="flex justify-between text-sm">
                    <span style={{ color: "rgba(255,255,255,0.50)" }}>
                      Listener Satisfaction
                    </span>
                    <span className="text-white font-medium">94%</span>
                  </div>
                  <div
                    className="h-2 w-full overflow-hidden rounded-full"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: "94%",
                        background:
                          "linear-gradient(to right, #7a5ae6, #e64a87)",
                      }}
                    />
                  </div>
                </div>

                <div
                  className="h-px w-full mb-6"
                  style={{ background: "rgba(122,90,230,0.18)" }}
                />

                {/* Mini stats */}
                <div className="grid grid-cols-3 gap-4 text-center mb-7">
                  <StatItem value="4.9★" label="Rating" />
                  <div
                    className="w-px h-full mx-auto"
                    style={{ background: "rgba(255,255,255,0.10)" }}
                  />
                  <StatItem value="50k+" label="Users" />
                  <div
                    className="w-px h-full mx-auto"
                    style={{ background: "rgba(255,255,255,0.10)" }}
                  />
                  <StatItem value="40+" label="Topics" />
                </div>

                {/* Status pills */}
                <div className="flex flex-wrap gap-2">
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide"
                    style={{
                      border: "1px solid rgba(255,255,255,0.10)",
                      background: "rgba(255,255,255,0.05)",
                      color: "rgba(255,255,255,0.70)",
                    }}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    LIVE NOW
                  </div>
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide"
                    style={{
                      border: "1px solid rgba(255,255,255,0.10)",
                      background: "rgba(255,255,255,0.05)",
                      color: "rgba(255,255,255,0.70)",
                    }}
                  >
                    <Crown className="w-3 h-3 text-yellow-400" />
                    CLINICIAN-LED
                  </div>
                </div>
              </div>
            </div>

            {/* Trusted-by marquee card */}
            <div
              data-aos="fade-left"
              data-aos-delay="400"
              className="relative overflow-hidden rounded-3xl py-7"
              style={{
                border: "1px solid rgba(122,90,230,0.25)",
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 24px 64px rgba(0,0,0,0.40)",
              }}
            >
              <h3
                className="mb-5 px-7 text-sm font-medium"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Sessions across every area of life
              </h3>

              <div
                className="relative flex overflow-hidden"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent, black 18%, black 82%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, black 18%, black 82%, transparent)",
                }}
              >
                <div className="animate-marquee flex gap-10 whitespace-nowrap px-4">
                  {[...TRUSTED, ...TRUSTED, ...TRUSTED].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 transition-all cursor-default"
                      style={{ opacity: 0.55 }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.opacity = "1")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.opacity = "0.55")
                      }
                    >
                      <item.Icon
                        className="h-5 w-5"
                        style={{ color: "#a78bfa" }}
                      />
                      <span className="text-sm font-semibold text-white tracking-tight">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background: "linear-gradient(to bottom, transparent, #140a26)",
        }}
      />
    </section>
  );
}
