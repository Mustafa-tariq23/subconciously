"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Testimonials", href: "#testimonials" },
  { label: "About Aaron", href: "#about" },
  { label: "Issues", href: "#issues" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      // Offset for the sticky nav height
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/6 bg-(--color-bg-primary)/90 backdrop-blur-xl shadow-[0_4px_32px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-17 max-w-6xl items-center justify-between px-5 sm:px-8"
          aria-label="Main navigation"
        >
          {/* ── Logo ── */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 text-[17px] font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 rounded-md"
          >
            Sub
            <span className="bg-linear-to-r from-(--color-accent) to-(--color-cta) bg-clip-text text-transparent">
              consciously
            </span>
          </a>

          {/* ── Desktop links ── */}
          <ul className="hidden items-center gap-1 md:flex" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <button
                  onClick={() => handleNav(href)}
                  className="rounded-lg cursor-pointer px-3.5 py-2 text-sm font-medium text-(--color-text-secondary) transition-colors duration-150 hover:text-white hover:bg-white/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          {/* ── CTA ── */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => handleNav("#how-it-works")}
              className="flex cursor-pointer items-center gap-1.5 rounded-full bg-linear-to-r from-(--color-accent) to-(--color-cta) px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(122,90,230,0.35)] transition-all duration-200 hover:shadow-[0_0_28px_rgba(122,90,230,0.55)] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            >
              Get the App
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>
      </header>

      {/* ── Mobile drawer ── */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-(--color-bg-primary)/70 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute inset-x-0 top-17 rounded-b-3xl border-b border-white/7 bg-(--color-bg-secondary)/95 backdrop-blur-xl px-5 pb-8 pt-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 ${
            menuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <button
                  onClick={() => handleNav(href)}
                  className="w-full rounded-xl px-4 py-3.5 text-left text-[15px] font-medium text-(--color-text-secondary) transition-colors hover:bg-white/6 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-white/[0.07] pt-5">
            <button
              onClick={() => handleNav("#how-it-works")}
              className="flex w-full items-center justify-center gap-2 rounded-full gradient-brand py-3.5 text-[15px] font-semibold text-white shadow-[0_0_20px_rgba(122,90,230,0.30)] transition-all hover:brightness-110"
            >
              Get the App
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
