---
name: page-layout
description: 'Compose full pages and sections that feel designed — not templated. Use when building landing pages, hero sections, feature sections, pricing pages, dashboards, or any full-page layout. Covers visual hierarchy, asymmetric composition, section rhythm, responsive grid patterns, and background decoration. Prevents the generic "three cards in a row" AI-template look.'
argument-hint: 'Page or section type, e.g. "SaaS landing page hero" or "dashboard overview"'
---

# Page Layout Skill

Full-page layouts should have **rhythm, contrast, and surprise**. AI-generated pages tend to be symmetric, predictable, and boxy. This skill breaks those patterns deliberately.

---

## The Anti-Template Principles

1. **Break the grid on purpose** — not every section is centered in a 12-col grid
2. **Alternate section density** — dense → spacious → dense creates breathing rhythm
3. **Use asymmetric two-column layouts** — `5/7` or `4/8` splits, not `6/6`
4. **Let backgrounds bleed** — gradient orbs and glows that cross section boundaries
5. **Stagger leading elements** — offset badges, tilted decorators, floating labels
6. **One section per page is "loud"** — hero or CTA; everything else is quieter

---

## Section Types & Patterns

### Hero Section

```tsx
<section className="relative overflow-hidden bg-[#140A26] pt-24 pb-32">
  {/* background orbs — deliberately off-center */}
  <div className="pointer-events-none absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-[#7A5AE6]/20 blur-[120px]" />
  <div className="pointer-events-none absolute top-16 right-0 w-[400px] h-[400px] rounded-full bg-[#E64A87]/15 blur-[100px]" />

  <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    {/* eyebrow badge — not centered, left-aligned for less generic feel */}
    <div className="inline-flex items-center gap-2 rounded-full border border-[#7A5AE6]/30 bg-[rgba(122,90,230,0.10)] px-4 py-1.5 text-xs font-semibold text-[#7A5AE6] uppercase tracking-widest mb-6">
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7A5AE6] opacity-60" />
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#7A5AE6]" />
      </span>
      Now in beta
    </div>

    {/* headline: mix weights to break monotony */}
    <h1 className="max-w-3xl text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
      <span className="text-white">Build faster.</span>
      <br />
      <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#DB2777] bg-clip-text text-transparent">
        Ship better.
      </span>
    </h1>

    <p className="mt-6 max-w-xl text-lg text-white/[0.60] leading-relaxed">
      Subheadline copy goes here. Keep it under 20 words. Specific, not vague.
    </p>

    {/* CTA row — primary + secondary, gap between */}
    <div className="mt-10 flex flex-wrap items-center gap-4">
      <button className="rounded-full px-7 py-3.5 bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#DB2777] text-white font-semibold shadow-[0_0_32px_rgba(230,74,135,0.28)] hover:brightness-110 active:scale-[0.97] transition-all duration-200">
        Get started free
      </button>
      <button className="flex items-center gap-2 text-sm font-medium text-white/[0.70] hover:text-white transition-colors">
        Watch demo <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </div>
</section>
```

### Features Section — Asymmetric 5/7 Split

```tsx
<section className="bg-[#140A26] py-24">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
      {/* content: 5 cols */}
      <div className="lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#7A5AE6] mb-3">
          Features
        </p>
        <h2 className="text-4xl font-bold text-white leading-tight">
          Everything you need in one place
        </h2>
        <p className="mt-4 text-white/[0.55] leading-relaxed">
          Supporting copy that is specific and benefit-oriented.
        </p>
        <ul className="mt-8 space-y-3">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-3 text-sm text-white/[0.72]"
            >
              <div className="rounded-full bg-[rgba(122,90,230,0.15)] p-1">
                <Check className="w-3 h-3 text-[#7A5AE6]" />
              </div>
              {f}
            </li>
          ))}
        </ul>
      </div>
      {/* visual: 7 cols */}
      <div className="lg:col-span-7">
        {/* product screenshot / UI preview here */}
      </div>
    </div>
  </div>
</section>
```

### Three-Feature Grid — Break Symmetry with a Wide Center Card

```tsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <FeatureCard /> {/* normal height */}
  <FeatureCard className="md:row-span-2 md:-mt-8" />{" "}
  {/* tall center card offset upward */}
  <FeatureCard />
  <FeatureCard />
</div>
```

### Pricing Section

Rules:

- Highlight the recommended plan with a **glow border** and `scale-105` lift
- Add a "Most popular" badge — offset to the top-right corner, not centered
- Use a subtle gradient background for the highlighted card

```tsx
<div className="relative rounded-2xl p-px bg-gradient-to-b from-[#7A5AE6]/60 to-[#E64A87]/40">
  <div className="rounded-2xl bg-[#1A0E30] p-8">{/* content */}</div>
  {/* badge — breaking out of the top edge */}
  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#DB2777] px-4 py-1 text-xs font-bold text-white">
    Most popular
  </div>
</div>
```

---

## Section Spacing Rhythm

| Section role     | Top padding | Bottom padding |
| ---------------- | ----------- | -------------- |
| Hero             | `pt-24`     | `pb-32`        |
| Standard content | `py-24`     | `py-24`        |
| Dense / data     | `py-16`     | `py-16`        |
| CTA / banner     | `py-20`     | `py-20`        |
| Footer           | `pt-16`     | `pb-8`         |

Always use `overflow-hidden` on sections that contain absolute-positioned decorative elements.

---

## Background Decoration Rules

- Place **one large orb** per section — not centered, slightly off to one side
- Second orb: opposite corner, smaller, different colour (`#E64A87`)
- Orbs never clip to exactly 50% — use `left-1/3` or `right-1/4` for organic feel
- Noise overlay on the root layout, not repeated per section
- Hero section can have a **radial gradient highlight** at the center: `bg-[radial-gradient(ellipse_at_50%_0%,rgba(122,90,230,0.25)_0%,transparent_70%)]`

---

## Typography in Layouts

- Section eyebrow: `text-xs font-semibold uppercase tracking-widest text-[#7A5AE6]`
- Section headline: `text-3xl sm:text-4xl font-bold text-white leading-tight`
- Hero headline: `text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight`
- Split headlines: mix `text-white` + gradient-clipped text for variety
- Body: `text-white/[0.55]` max width `max-w-lg` or `max-w-xl`

---

## Common Mistakes to Avoid

| Mistake                                                | Fix                                                   |
| ------------------------------------------------------ | ----------------------------------------------------- |
| Three equal-height cards in a perfect row              | Vary heights, offsets, or use a featured card         |
| Section headline centered, body centered, CTA centered | Left-align content sections; center only hero and CTA |
| Same spacing for every section                         | Use the spacing rhythm table                          |
| Gradient blobs perfectly centered                      | Offset them — `left-1/3`, `top-1/4`, etc.             |
| White background sections mixed in                     | All sections use `#140A26` or `#24163E`               |
| `text-gray-*` anywhere                                 | All text is white/opacity                             |

---

## Subconsciously Rebuild Blueprint

For this project, default page order should be:

1. Hero with atmospheric image background + app CTA badges
2. Testimonial wall with 3-column quote layout (desktop)
3. Meet expert section with FAQ and portrait
4. Subscribe steps with 3 stacked phone visuals
5. Issues list showcase with image and alphabetical affordance
6. Footer with brand/nav/social/legal/contact

Layout constraints for parity:

- Keep long-form sections single-column on mobile for readability.
- Convert quote walls to 3 columns only at `lg` and above.
- Allow image-led sections to breathe: avoid wrapping portrait/device in cramped cards unless intentional.
- Preserve obvious section boundaries via spacing + divider lines, not harsh full-black blocks.
