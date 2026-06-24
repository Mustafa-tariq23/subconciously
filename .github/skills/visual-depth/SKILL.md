---
name: visual-depth
description: "Add atmospheric depth, texture, and visual richness to prevent flat, AI-generated-looking UIs. Use when a design feels too flat, lacks atmosphere, needs more premium feel, or when adding background decoration, noise textures, gradient orbs, glassmorphism layers, glow effects, mesh gradients, or decorative SVG elements. Makes UIs feel crafted, not generated."
argument-hint: 'Describe what feels flat or what kind of depth to add, e.g. "hero section needs more atmosphere" or "card feels too flat"'
---

# Visual Depth Skill

Flat UIs look AI-generated. Depth comes from **layering** — multiple overlapping semi-transparent elements that create atmosphere, shadow, and dimensionality without looking cluttered.

---

## The Depth Stack

Think in layers, from back to front:

```
Layer 0 — Page canvas           #140A26 solid
Layer 1 — Gradient orbs         Large blurred colour blobs
Layer 2 — Noise texture         White noise at ~6% opacity
Layer 3 — Section backgrounds   #24163E or gradient panels
Layer 4 — Card surfaces         rgba(255,255,255,0.035) + blur
Layer 5 — Content               Text, icons, UI elements
Layer 6 — Decorative overlays   Shimmer lines, glow rings, badges
```

Every page should have all 7 layers active somewhere.

---

## Layer 0 — Page Canvas

```tsx
// Root layout
<body className="bg-[#140A26] text-white min-h-screen antialiased">
```

Never override with white or grey backgrounds.

---

## Layer 1 — Gradient Orbs

The most impactful depth element. Large, blurred, slow-moving colour blobs.

```tsx
// Standard hero orb setup (two orbs, asymmetric)
<div className="pointer-events-none absolute inset-0 overflow-hidden">
  {/* primary violet orb — upper left */}
  <div className="absolute -top-40 -left-20 w-[700px] h-[700px] rounded-full bg-[#7A5AE6]/25 blur-[160px]" />
  {/* secondary pink orb — lower right */}
  <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#E64A87]/15 blur-[130px]" />
</div>
```

**Rules for orbs:**

- Never center them — offset by `1/3` or `1/4` of the container
- Keep violet orb opacity `0.20–0.25`, pink orb `0.12–0.18`
- Blur: `blur-[100px]` to `blur-[160px]` — bigger blur = more atmospheric
- Use `overflow-hidden` on the parent to clip orbs at boundaries
- Don't use more than 2–3 orbs per section

**Orb placement variants:**

```tsx
// Top-center radial (for sections with centered headlines)
<div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_50%_0%,rgba(122,90,230,0.30)_0%,transparent_70%)]" />

// Corner accent (for cards/panels)
<div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#7A5AE6]/20 blur-3xl pointer-events-none" />

// Bottom fade (to blend sections)
<div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-[#140A26]" />
```

---

## Layer 2 — Noise Texture

Add once at the root layout. Creates an organic, film-grain feel that makes the palette look rendered, not digital.

**Option A — PNG noise (recommended):**

1. Generate a 200×200 white noise PNG (any online tool, e.g. grainy.fyi)
2. Save to `public/noise.png`
3. Add in layout:

```tsx
<div
  aria-hidden
  className="pointer-events-none fixed inset-0 opacity-[0.06] mix-blend-overlay"
  style={{ backgroundImage: "url(/noise.png)", backgroundSize: "200px 200px" }}
/>
```

**Option B — CSS noise (no file needed):**

```css
/* globals.css */
.noise::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.06;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}
```

---

## Layer 4 — Glassmorphism Cards

Glass cards need three properties working together:

```tsx
<div className="
  bg-white/[0.035]          /* surface — very low opacity */
  backdrop-blur-sm           /* frosted glass effect */
  border border-white/[0.08] /* barely-visible edge */
  rounded-2xl
">
```

**When to increase glass opacity:**

- Modals / dialogs: `bg-[#1A0E30]/95 backdrop-blur-xl`
- Dropdowns / popovers: `bg-[#1A0E30]/90 backdrop-blur-lg`
- Tooltips: `bg-[#1A0E30] border-white/[0.10]`

---

## Layer 6 — Decorative Overlays

These fine details are what separate handcrafted from generated:

### Shimmer line (top of card)

Use the `<ShimmerLine />` primitive from `components/ui/ShimmerLine.tsx`:

```tsx
import { ShimmerLine } from "@/components/ui/ShimmerLine";

<ShimmerLine />                   // violet (default)
<ShimmerLine variant="soft" />    // 20% opacity
<ShimmerLine variant="pink" />    // pink → violet
<ShimmerLine variant="accent" />  // accent → transparent
<ShimmerLine className="my-16" /> // as a section divider with margin
```

If writing raw markup, use the CSS utility classes from `globals.css`:
```tsx
<div aria-hidden className="h-px w-full shimmer-line-x" />
<div aria-hidden className="h-px w-full shimmer-line-x-pink" />
```

### Gradient border (highlighted card)

Use the `.gradient-border-brand` CSS utility class:

```tsx
// Wrap card content in gradient border
<div className="gradient-border-brand p-px rounded-2xl">
  <div className="rounded-2xl bg-[#1A0E30] p-6">{/* content */}</div>
</div>
```

### Glass surfaces

Use CSS utility classes instead of inline `rgba()` styles:

```tsx
<div className="glass-surface rounded-2xl p-6">...</div>     // rgba(255,255,255,0.04) + border 0.09
<div className="glass-surface-sm rounded-2xl p-4">...</div>  // rgba(255,255,255,0.05) + border 0.12
<div className="card-accent rounded-2xl p-6">...</div>       // rgba(255,255,255,0.04) + accent border
```

### Dot grid background

Use the `<DotGrid />` primitive from `components/ui/DotGrid.tsx` — no inline style needed:

```tsx
import { DotGrid } from "@/components/ui/DotGrid";

// Default opacity (~0.04)
<DotGrid />

// Custom opacity
<DotGrid className="opacity-[0.035]" />
```

If writing raw markup (not recommended), use `.dot-grid` from `globals.css`:

```tsx
<div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-[0.035]" />
```

### Inner glow ring (on focus/active)

```tsx
className = "ring-2 ring-[#7A5AE6]/40 ring-offset-2 ring-offset-[#140A26]";
```

### Ambient card glow (hover)

```tsx
className =
  "hover:shadow-[0_8px_40px_rgba(122,90,230,0.20)] transition-shadow duration-300";
```

---

## Mesh Gradient Backgrounds

For hero sections that need extra drama:

```css
/* globals.css */
.hero-mesh {
  background:
    radial-gradient(
      ellipse at 20% 0%,
      rgba(122, 90, 230, 0.35) 0%,
      transparent 50%
    ),
    radial-gradient(
      ellipse at 80% 0%,
      rgba(230, 74, 135, 0.2) 0%,
      transparent 50%
    ),
    radial-gradient(
      ellipse at 50% 100%,
      rgba(93, 67, 199, 0.25) 0%,
      transparent 60%
    ),
    #140a26;
}
```

Apply with `className="hero-mesh"` instead of a single bg colour.

---

## Section Transition (blending sections together)

Prevent hard section edges:

```tsx
{
  /* bottom of section */
}
<div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-[#140A26] pointer-events-none" />;

{
  /* top of next section */
}
<div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-t from-transparent to-[#140A26] pointer-events-none" />;
```

---

## Depth Diagnostic

If a section feels flat, run through this checklist:

| Missing?                        | Fix                                                 |
| ------------------------------- | --------------------------------------------------- |
| No orbs                         | Add 1–2 gradient orbs, offset from center           |
| Cards look like rectangles      | Add shimmer line + ambient glow on hover            |
| Text feels pasted on            | Check text hierarchy — 3 opacity levels             |
| All elements same visual weight | Add a "loud" element: gradient number, glow CTA     |
| Background too uniform          | Add dot grid or noise layer                         |
| Sections clearly separated      | Add gradient fades at section boundaries            |
| Icons flat                      | Apply iconography skill — add containers and colour |

---

## What to Avoid

| Avoid                                   | Why                                              |
| --------------------------------------- | ------------------------------------------------ |
| `background: #000` or `#111`            | Kills palette warmth — use `#140A26`             |
| `box-shadow: 0 2px 4px rgba(0,0,0,0.3)` | Cold, dark shadow doesn't match palette          |
| `border: 1px solid #333`                | Too harsh — use `rgba(255,255,255,0.08)`         |
| Perfectly centered orbs                 | Symmetry = template. Offset everything           |
| `blur-sm` on orbs                       | Too subtle. Use `blur-[100px]`+                  |
| Multiple noise layers                   | One at root is enough; stacking makes it obvious |

---

## Subconsciously Rebuild Notes

- Hero uses a photo background in source references; keep photo usage but add gradient overlay to match this palette.
- Portrait/device images should be framed with soft vignettes and section-edge fades to avoid hard cutouts.
- Avoid flat pure-black separators between sections; blend with gradient transitions.
- Keep one atmospheric backdrop per section. Do not stack multiple competing photos and heavy orbs together.
- Footer can be denser and darker, but still retain subtle violet/pink ambient light so it feels part of the same system.
