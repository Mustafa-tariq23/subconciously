"use client";

import { ShieldCheck, Play, Award } from "lucide-react";
import { CREDENTIALS, PULL_QUOTES } from "@/lib/constants";
import { DotGrid } from "@/components/ui/DotGrid";
import { ShimmerLine } from "@/components/ui/ShimmerLine";
import { SectionBadge } from "@/components/ui/SectionBadge";

/* ─── MeetExpertSection ──────────────────────────────────────────────────── */

export default function MeetExpertSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-28 sm:py-36"
      aria-labelledby="meet-expert-heading"
    >
      {/* ── Background depth ─────────────────────────────────────── */}
      {/* Background depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-32 top-0 h-full w-1/2 [background:radial-gradient(ellipse_at_0%_50%,rgba(122,90,230,0.16)_0%,transparent_65%)]" />
        <div className="absolute -right-16 bottom-0 h-96 w-96 rounded-full blur-[130px] bg-cta/10" />
        <ShimmerLine variant="accent" className="absolute inset-x-0 top-0" />
      </div>

      <DotGrid className="opacity-[0.04]" />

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
                className="absolute inset-0 scale-110 rounded-3xl blur-3xl [background:linear-gradient(135deg,rgba(122,90,230,0.25),rgba(230,74,135,0.18))]"
              />

              {/* Gradient border wrapper */}
              <div className="relative rounded-3xl gradient-border-brand">
                <div
                  className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-(--color-bg-secondary)"
                  style={{ aspectRatio: "4/5" }}
                >
                  {/* Interior radial glow */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-10 [background:radial-gradient(ellipse_at_50%_0%,rgba(122,90,230,0.12)_0%,transparent_60%)]"
                  />

                  {/* Subtle grid line decoration */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-size-[48px_48px]"
                  />

                  {/* Full-bleed portrait photo */}
                  <img
                    src="https://fastly.picsum.photos/id/22/4434/3729.jpg?hmac=fjZdkSMZJNFgsoDh8Qo5zdA_nSGUAWvKLyyqmEt2xs0"
                    alt="Aaron Surtees"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />

                  {/* Gradient scrim — fades photo into card bg at bottom */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 [background:linear-gradient(to_top,rgba(18,10,35,1)_0%,rgba(18,10,35,0.55)_45%,transparent_72%)]"
                  />

                  {/* Subtle accent tint overlay */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_30%_0%,rgba(122,90,230,0.18)_0%,transparent_55%),radial-gradient(ellipse_at_80%_90%,rgba(230,74,135,0.10)_0%,transparent_50%)]"
                  />

                  {/* Name card at bottom */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5">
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
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold bg-accent/18 text-[#a78bfa] border border-accent/25"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ShimmerLine className="absolute inset-x-0 top-0 z-20" />
                </div>
              </div>

              {/* ── Floating "Verified" badge ─────────────────── */}
              <div className="absolute -right-4 -top-4 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 backdrop-blur-md sm:-right-5 bg-(--color-bg-primary)/85 border border-accent/35 shadow-[0_8px_32px_rgba(122,90,230,0.20)]">
                <ShieldCheck className="h-4 w-4 text-(--color-accent)" />
                <span className="text-xs font-semibold text-(--color-text-primary)">
                  Verified Expert
                </span>
              </div>

              {/* ── Floating audio badge ──────────────────────── */}
              {/* <div
                className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl px-4 py-3 backdrop-blur-md animate-float sm:-left-5 bg-(--color-bg-primary)/85 border border-cta/30 shadow-[0_8px_32px_rgba(230,74,135,0.15)]"
                style={{ animationDelay: "1.2s" }}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gradient-brand">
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
              </div> */}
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
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
                    <c.icon className="h-4 w-4 text-(--color-accent)" />
                  </div>
                  <p className="text-xs font-semibold leading-snug text-(--color-text-primary)">
                    {c.label}
                  </p>
                  <p className="mt-1 text-[10px] text-(--color-text-tertiary)">
                    {c.sub}
                  </p>
                  <ShimmerLine className="absolute inset-x-0 bottom-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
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
            <SectionBadge color="cta" pulse className="mb-7">
              Your Guide
            </SectionBadge>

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

            <ShimmerLine className="my-8" />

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
                    className="pointer-events-none absolute left-0 top-0 bottom-0 w-0.5 rounded-full bg-linear-to-b from-(--color-accent) to-(--color-cta)"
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
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white gradient-brand">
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
                className="shrink-0 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_var(--color-cta-glow)] active:scale-[0.97] gradient-brand"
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
