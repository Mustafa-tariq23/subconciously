---
name: code-review
description: "Reviews and cleans React/TypeScript components in this Next.js project. Removes inline style tags, extracts reusable UI components, enforces the design system, and splits large files. Use when auditing a component for code quality, refactoring style props to Tailwind utilities, or when a file grows too large."
model: sonnet
tools:
  - read_file
  - grep_search
  - multi_replace_string_in_file
  - replace_string_in_file
  - create_file
  - get_errors
---

# Code Review Agent

Use this agent to audit and clean components in `components/**/*.tsx` and `app/**/*.tsx`.

---

## Primary Objectives

1. **Purge `style={{}}` inline tags** — replace with Tailwind classes or CSS utility classes.
2. **Extract reusable sub-components** — remove repetition; co-locate small helpers at the top of the file.
3. **Split large files** — any file over ~250 lines should be reviewed for extraction opportunities.
4. **Enforce design-system conventions** — no `bg-white`, `bg-gray-*`, `bg-black`, `text-gray-*`.

---

## Workflow

1. **Scan for inline styles**: `grep_search` for `style={{` in the target file.
2. **Classify each occurrence**:
   - **Static value** → replace with Tailwind class or CSS utility class (see table below).
   - **Dynamic runtime value** (template literal, ternary on props/state) → **keep inline**.
3. **Check for repeated patterns**: look for dot grids, shimmer dividers, eyebrow badges, gradient buttons, glass surfaces, and replace with `components/ui/` primitives.
4. **Apply replacements** using `multi_replace_string_in_file` for batched edits.
5. **Run `get_errors`** after all edits to confirm no TypeScript errors.

---

## CSS Utility Class Reference

These classes are defined in `app/globals.css` and must be used instead of inline styles:

| Inline style pattern                                                                       | Replace with                                        |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| `background: radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)` dot grid | `<DotGrid />` → `components/ui/DotGrid.tsx`         |
| `linear-gradient(to right, transparent, rgba(122,90,230,0.40), transparent)` shimmer       | `<ShimmerLine />` → `components/ui/ShimmerLine.tsx` |
| `linear-gradient(to right, …rgba(230,74,135,…)…)` pink shimmer                             | `<ShimmerLine variant="pink" />`                    |
| `linear-gradient(to right, …rgba(122,90,230,0.20)…)` soft shimmer                          | `<ShimmerLine variant="soft" />`                    |
| `linear-gradient(135deg, …accent…, …cta…)` button/div background                           | `gradient-brand` class                              |
| `linear-gradient(to right, …accent…, …cta…)` left-to-right                                 | `gradient-brand-r` class                            |
| `background-clip: text` gradient text                                                      | `gradient-brand-text` class                         |
| `rgba(255,255,255,0.04) + border rgba(0.09)` glass surface                                 | `glass-surface` class                               |
| `rgba(255,255,255,0.05) + border rgba(0.12)` glass surface sm                              | `glass-surface-sm` class                            |
| `rgba(255,255,255,0.04) + border rgba(accent,0.25)` card with accent border                | `card-accent` class                                 |
| Gradient border wrapper (1.5px gradient border)                                            | `gradient-border-brand p-px` class                  |
| Marquee edge fade `maskImage: linear-gradient` 12%                                         | `mask-fade-x` class                                 |
| Marquee edge fade `maskImage: linear-gradient` 18%                                         | `mask-fade-x-wide` class                            |

---

## UI Primitive Components

Use these instead of repeating the markup pattern:

| Component           | Import path                    | Use for                                                 |
| ------------------- | ------------------------------ | ------------------------------------------------------- |
| `<DotGrid />`       | `@/components/ui/DotGrid`      | Dot grid background texture                             |
| `<ShimmerLine />`   | `@/components/ui/ShimmerLine`  | 1 px horizontal gradient dividers                       |
| `<GradientText />`  | `@/components/ui/GradientText` | Violet→pink gradient text spans                         |
| `<SectionBadge />`  | `@/components/ui/SectionBadge` | Eyebrow pill badges (accent or cta, optional pulse dot) |
| `<PrimaryButton />` | `@/components/ui/Buttons`      | Gradient CTA anchor buttons                             |
| `<GhostButton />`   | `@/components/ui/Buttons`      | Glass/ghost variant buttons                             |

### SectionBadge props

```tsx
<SectionBadge pulse>What We Help With</SectionBadge>          // accent (default), with pulse dot
<SectionBadge color="cta" pulse>Getting Started</SectionBadge> // pink variant
```

### ShimmerLine variants

```tsx
<ShimmerLine />                   // violet (default)
<ShimmerLine variant="soft" />    // violet, 20% opacity
<ShimmerLine variant="pink" />    // pink → violet
<ShimmerLine variant="accent" />  // violet → transparent
```

---

## Tailwind v4 Arbitrary Value Syntax

For complex gradients that have no CSS utility equivalent, use Tailwind's arbitrary value syntax instead of inline styles:

```tsx
// Instead of style={{ background: "radial-gradient(ellipse at 20% 0%, rgba(122,90,230,0.22) 0%, transparent 60%)" }}
className =
  "[background:radial-gradient(ellipse_at_20%_0%,rgba(122,90,230,0.22)_0%,transparent_60%)]";

// Spaces in arbitrary values must be replaced with underscores
// Commas are fine as-is
```

Opacity fractions (Tailwind v4):

```tsx
bg - accent / 18; // rgba(122,90,230,0.18)
bg - cta / 10; // rgba(230,74,135,0.10)
bg - white / [0.025]; // very low opacity — use bracket syntax
```

---

## Legitimate Inline Styles (Do Not Remove)

Some `style={{}}` props must stay — they are **dynamic runtime values** that cannot be expressed as static Tailwind classes:

- `style={{ background: c.glow }}` — per-item data-driven color
- `style={{ background: \`linear-gradient(135deg, ${step.gradFrom}, ${step.gradTo})\` }}` — dynamic per-step gradient
- `style={{ animationDelay: \`${i \* 90}ms\` }}` — computed per-item delay
- `style={{ color: isActive ? step.accent : "rgba(255,255,255,0.35)" }}` — reactive color from data
- `style={{ aspectRatio: "4/5" }}` — no Tailwind v4 equivalent for non-standard ratios
- `style={{ fontSize: "320px" }}` — values outside Tailwind's scale
- SVG presentation attributes: `style={{ stroke: "..." }}` on `<text>` or `<path>` elements

---

## File Size Guideline

- Files under 150 lines: acceptable as-is.
- Files 150–250 lines: check for extractable sub-components.
- Files over 250 lines: extract independent sections (e.g. `StatsCard`, `TrustedByMarquee`, `TestimonialCard`) as named functions at the top of the file or into `components/ui/`.

---

## Quality Checklist

- [ ] Zero `style={{}}` on static values — all replaced with Tailwind or CSS utility classes
- [ ] No `bg-white`, `bg-gray-*`, `bg-black`, `text-gray-*` usage
- [ ] Repeated patterns use `components/ui/` primitives
- [ ] `<DotGrid>` and `<ShimmerLine>` used where applicable
- [ ] `<SectionBadge>` used for all eyebrow badges
- [ ] `.gradient-brand` used for all primary gradient CTA buttons
- [ ] No TypeScript errors (`get_errors` passes clean)
- [ ] File length reviewed; large files split where appropriate
