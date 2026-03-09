"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Apple,
} from "lucide-react";

/* ─── Data ───────────────────────────────────────────────────────────────── */

const NAV_COLS = [
  {
    title: "Product",
    links: [
      { label: "How It Works", href: "#" },
      { label: "Browse Sessions", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Download App", href: "#" },
    ],
  },
  {
    title: "Issues",
    links: [
      { label: "Anxiety & Panic", href: "#" },
      { label: "Sleep Issues", href: "#" },
      { label: "Confidence", href: "#" },
      { label: "View All 40+", href: "#", pulse: true },
    ],
  },
];

const CONTACT = [
  {
    Icon: Mail,
    text: "hello@subconsciously.com",
    href: "mailto:hello@subconsciously.com",
  },
  { Icon: Phone, text: "+44 20 0000 0000", href: "tel:+442000000000" },
  { Icon: MapPin, text: "London, United Kingdom", href: undefined },
];

const SOCIALS = [
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Twitter, label: "X / Twitter", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Cookie Settings", href: "#" },
];

/* ─── TextHoverEffect ────────────────────────────────────────────────────── */

function TextHoverEffect({
  text,
  duration,
}: {
  text: string;
  duration?: number;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (svgRef.current) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
      setMaskPosition({ cx: `${cxPercentage}%`, cy: `${cyPercentage}%` });
    }
  }, [cursor]);

  // Trigger the draw animation each time the element scrolls into view
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimKey((k) => k + 1);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 900 120"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className="select-none uppercase cursor-pointer"
    >
      <defs>
        {/* Gradient used for the hover-reveal layer */}
        <linearGradient id="scTextGradient" gradientUnits="userSpaceOnUse">
          {hovered && (
            <>
              <stop offset="0%" stopColor="#e64a87" />
              <stop offset="33%" stopColor="#a78bfa" />
              <stop offset="66%" stopColor="#7a5ae6" />
              <stop offset="100%" stopColor="#e64a87" />
            </>
          )}
        </linearGradient>
        {/* Gradient used for the animated stroke draw */}
        <linearGradient
          id="scStrokeGradient"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="900"
          y2="0"
        >
          <stop offset="0%" stopColor="#e64a87" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#a78bfa" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#7a5ae6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e64a87" stopOpacity="0.9" />
        </linearGradient>
        <motion.radialGradient
          id="scRevealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="scTextMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#scRevealMask)"
          />
        </mask>
      </defs>

      {/* Ghost outline — always subtly present */}
      <text
        x="50%"
        y="55%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.6"
        fontSize="90"
        fontWeight="bold"
        fontFamily="system-ui, sans-serif"
        className="fill-transparent"
        style={{ stroke: "rgba(122,90,230,0.22)" }}
      >
        {text}
      </text>

      {/* Animated stroke-draw — violet→pink gradient, loops while in view */}
      <motion.text
        key={animKey}
        x="50%"
        y="55%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.7"
        fontSize="90"
        fontWeight="bold"
        fontFamily="system-ui, sans-serif"
        className="fill-transparent"
        stroke="url(#scStrokeGradient)"
        initial={{ strokeDashoffset: 3000, strokeDasharray: 3000 }}
        animate={{ strokeDashoffset: 0, strokeDasharray: 3000 }}
        transition={{ duration: 4.5, ease: "easeInOut" }}
      >
        {text}
      </motion.text>

      {/* Mouse-tracked gradient reveal */}
      <text
        x="50%"
        y="55%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke="url(#scTextGradient)"
        strokeWidth="0.7"
        fontSize="90"
        fontWeight="bold"
        fontFamily="system-ui, sans-serif"
        mask="url(#scTextMask)"
        className="fill-transparent"
      >
        {text}
      </text>
    </svg>
  );
}

/* ─── FooterBg ───────────────────────────────────────────────────────────── */

function FooterBg() {
  return (
    <div
      className="absolute inset-0 z-0"
      style={{
        background:
          "radial-gradient(125% 125% at 50% 10%, rgba(20,10,38,0.85) 50%, rgba(122,90,230,0.18) 100%)",
      }}
    />
  );
}

/* ─── SiteFooter ─────────────────────────────────────────────────────────── */

export default function SiteFooter() {
  return (
    <footer
      className="relative overflow-hidden rounded-3xl m-4 sm:m-8"
      style={{ background: "rgba(20,10,38,0.80)" }}
      aria-label="Site footer"
    >
      <FooterBg />

      {/* Dot grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-8 pt-14 sm:px-14">
        {/* ── Main grid ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">
          {/* Brand column */}
          <div
            data-aos="fade-up"
            data-aos-delay="0"
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-2xl text-base font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, #7a5ae6, #e64a87)",
                  boxShadow: "0 0 24px rgba(122,90,230,0.45)",
                }}
              >
                S
              </div>
              <span className="text-2xl font-bold text-white">
                Subconsciously
              </span>
            </div>
            <p className="text-sm leading-relaxed text-(--color-text-tertiary)">
              Clinically-informed hypnotherapy sessions, available the moment
              you press play.
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-(--color-text-secondary) transition-all duration-200 hover:text-white"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              >
                <Apple className="h-3.5 w-3.5" /> App Store
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-(--color-text-secondary) transition-all duration-200 hover:text-white"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              >
                <ArrowRight className="h-3.5 w-3.5" /> Google Play
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {NAV_COLS.map((col, i) => (
            <div
              key={col.title}
              data-aos="fade-up"
              data-aos-delay={String((i + 1) * 100)}
            >
              <h4 className="mb-6 text-base font-semibold text-white">
                {col.title}
              </h4>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li
                    key={link.label}
                    className="relative flex items-center gap-10"
                  >
                    <a
                      href={link.href}
                      className="text-sm text-(--color-text-tertiary) transition-colors duration-150 hover:text-(--color-accent)"
                    >
                      {link.label}
                    </a>
                    {link.pulse && (
                      <span className="h-2 w-2 rounded-full bg-(--color-accent) animate-pulse" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h4 className="mb-6 text-base font-semibold text-white">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              {CONTACT.map(({ Icon, text, href }, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-(--color-accent)" />
                  {href ? (
                    <a
                      href={href}
                      className="text-sm text-(--color-text-tertiary) transition-colors duration-150 hover:text-(--color-accent)"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm text-(--color-text-tertiary)">
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Divider ────────────────────────────────────────────── */}
        <hr
          className="border-t"
          style={{ borderColor: "rgba(122,90,230,0.18)" }}
        />

        {/* ── Bottom bar ─────────────────────────────────────────── */}
        <div
          data-aos="fade-up"
          className="flex flex-col items-center justify-between gap-4 py-6 text-sm sm:flex-row"
        >
          <div className="flex items-center gap-5 text-(--color-text-tertiary)">
            {SOCIALS.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="transition-colors duration-150 hover:text-(--color-accent)"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-(--color-text-tertiary)">
            {LEGAL.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors duration-150 hover:text-(--color-text-primary)"
              >
                {item.label}
              </a>
            ))}
            <span className="hidden sm:inline opacity-30">·</span>
            <span>&copy; {new Date().getFullYear()} Subconsciously Ltd.</span>
          </div>
        </div>
      </div>

      {/* ── TextHoverEffect watermark ───────────────────────────── */}
      <div className="hidden lg:flex h-56 -mt-40 -mb-10 px-8 text-white">
        <TextHoverEffect text="Subconsciously" />
      </div>
    </footer>
  );
}
