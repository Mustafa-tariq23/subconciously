---
name: iconography
description: "Style, treat, and implement icons so they look custom-designed rather than generic or AI-generated. Use when adding any icon to a UI — feature sections, nav items, buttons, stat cards, empty states, or decorative elements. Covers Lucide React icon styling, gradient icon containers, glow treatments, animated icons, and SVG custom touches. Prevents flat, unstyled, default-looking icons."
argument-hint: 'Icon use-case, e.g. "feature section icons" or "nav icons with active state"'
---

# Iconography Skill

The fastest way to make a UI look AI-generated is **unstyled, flat icons dropped straight into a div**. This skill prevents that. Every icon gets a treatment — a container, a colour, a context — that makes it feel like a deliberate design decision.

---

## The Core Rule

**Never render a bare icon.** Always give it at least one of:

- A styled container (rounded bg)
- A gradient colour treatment
- A glow/shadow
- An animated state

```tsx
// ❌ AI-generated look
<Zap className="w-6 h-6 text-gray-400" />

// ✅ Designed look
<div className="inline-flex rounded-xl bg-gradient-to-br from-[#7A5AE6]/20 to-[#E64A87]/10 border border-[#7A5AE6]/20 p-3">
  <Zap className="w-5 h-5 text-[#7A5AE6]" />
</div>
```

---

## Icon Size Scale

| Context              | Container | Icon size              | Rounded       |
| -------------------- | --------- | ---------------------- | ------------- |
| Inline / label       | none      | `w-4 h-4`              | —             |
| Button / chip        | none      | `w-4 h-4`              | —             |
| List item lead       | `p-2`     | `w-4 h-4`              | `rounded-lg`  |
| Card feature         | `p-2.5`   | `w-5 h-5`              | `rounded-xl`  |
| Section feature tile | `p-3`     | `w-5 h-5` or `w-6 h-6` | `rounded-xl`  |
| Hero / large feature | `p-4`     | `w-7 h-7`              | `rounded-2xl` |
| Empty state          | `p-5`     | `w-8 h-8`              | `rounded-2xl` |

---

## Container Treatments

### 1. Violet Soft (default accent)

```tsx
<div className="inline-flex rounded-xl bg-[rgba(122,90,230,0.12)] border border-[#7A5AE6]/20 p-2.5">
  <Icon className="w-5 h-5 text-[#7A5AE6]" />
</div>
```

### 2. Gradient Mesh (prominent feature)

```tsx
<div className="inline-flex rounded-xl bg-gradient-to-br from-[#7A5AE6]/20 to-[#E64A87]/10 border border-[#7A5AE6]/25 p-3">
  <Icon className="w-5 h-5 text-[#7A5AE6]" />
</div>
```

### 3. CTA Pink (action-oriented icon)

```tsx
<div className="inline-flex rounded-xl bg-[rgba(230,74,135,0.12)] border border-[#E64A87]/20 p-2.5">
  <Icon className="w-5 h-5 text-[#E64A87]" />
</div>
```

### 4. Dark Inset (subtle, data-dense UIs)

```tsx
<div className="inline-flex rounded-xl bg-white/[0.05] border border-white/[0.08] p-2.5">
  <Icon className="w-5 h-5 text-white/[0.72]" />
</div>
```

### 5. Glow Float (hero / empty state)

```tsx
<div className="relative inline-flex rounded-2xl bg-gradient-to-br from-[#7A5AE6]/20 to-[#E64A87]/10 border border-[#7A5AE6]/25 p-5">
  {/* ambient glow behind icon */}
  <div className="absolute inset-0 rounded-2xl bg-[#7A5AE6]/20 blur-xl" />
  <Icon className="relative w-8 h-8 text-[#7A5AE6]" />
</div>
```

---

## Gradient Icon Colour

For large/hero icons, apply a gradient to the SVG stroke using a `linearGradient` definition:

```tsx
<svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
  <defs>
    <linearGradient id="iconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#8B5CF6" />
      <stop offset="100%" stopColor="#FF4D8F" />
    </linearGradient>
  </defs>
  <path
    stroke="url(#iconGrad)"
    strokeWidth="1.5"
    strokeLinecap="round"
    d="..."
  />
</svg>
```

Or, for Lucide icons wrapped in a gradient text trick (fill icons only):

```tsx
<span className="bg-gradient-to-br from-[#8B5CF6] to-[#FF4D8F] bg-clip-text text-transparent inline-flex">
  <Star className="w-6 h-6 fill-current" />
</span>
```

---

## Navigation Icons

Active state must be visually distinct — never just `text-white` vs `text-gray-400`:

```tsx
// Active nav item
<div className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-[rgba(122,90,230,0.12)] border border-[#7A5AE6]/20">
  <div className="rounded-lg bg-[#7A5AE6]/20 p-1.5">
    <Home className="w-4 h-4 text-[#7A5AE6]" />
  </div>
  <span className="text-sm font-semibold text-white">Home</span>
</div>

// Inactive nav item
<div className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.04] transition-colors">
  <Home className="w-4 h-4 text-white/[0.45]" />
  <span className="text-sm font-medium text-white/[0.60]">Home</span>
</div>
```

---

## Animated Icon Treatments

### Hover Spin (loading / refresh icons)

```tsx
<button className="group rounded-xl bg-white/[0.05] border border-white/[0.08] p-2.5 hover:bg-white/[0.08] transition-colors">
  <RefreshCw className="w-4 h-4 text-white/[0.60] group-hover:rotate-180 transition-transform duration-500" />
</button>
```

### Hover Scale + Glow (CTA icons)

```tsx
<div className="group inline-flex rounded-xl bg-[rgba(122,90,230,0.12)] border border-[#7A5AE6]/20 p-3 cursor-pointer hover:bg-[rgba(122,90,230,0.22)] transition-all duration-200">
  <ArrowRight className="w-5 h-5 text-[#7A5AE6] group-hover:translate-x-0.5 transition-transform duration-200" />
</div>
```

### Pulse Dot (status / live indicator)

```tsx
<span className="relative flex h-2.5 w-2.5">
  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
</span>
```

---

## Empty State Icons

Empty states need the most care — they're the most likely to look generic:

```tsx
<div className="flex flex-col items-center gap-5 py-16 text-center">
  {/* layered glow icon */}
  <div className="relative">
    <div className="absolute inset-0 rounded-full bg-[#7A5AE6]/20 blur-2xl scale-150" />
    <div className="relative rounded-2xl bg-gradient-to-br from-[#7A5AE6]/15 to-[#E64A87]/10 border border-[#7A5AE6]/20 p-5">
      <Inbox className="w-8 h-8 text-[#7A5AE6]" />
    </div>
  </div>
  <div>
    <p className="text-base font-semibold text-white">Nothing here yet</p>
    <p className="mt-1 text-sm text-white/[0.45] max-w-xs">
      Add your first item to get started.
    </p>
  </div>
</div>
```

---

## What to Avoid

| Avoid                                           | Use instead                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `text-gray-400` on icons                        | `text-white/[0.45]` or a palette colour          |
| `text-gray-600` dark icons                      | Any white/opacity variant                        |
| Bare icon with no container in feature sections | Icon + styled container                          |
| All icons the same colour                       | Vary by context: accent, CTA, neutral            |
| Heroicons / flat outline style                  | Lucide React — consistent, geometric, 1.5 stroke |
| Multiple different icon libraries               | Lucide React only                                |
| Icons sized at `w-8 h-8` inline in text         | Match size to context (see size scale table)     |

---

## Subconsciously Rebuild Notes

Use this when recreating sections from `subconsciously.com`:

- Footer social icons (Instagram, YouTube, LinkedIn) should be `w-6 h-6` inside subtle circular hit areas for touch support.
- FAQ rows should use `Plus`/`Minus` or `ChevronDown` with animated rotate on expand.
- "How to Subscribe" step numbers are typography-first; avoid replacing the number marker with icons.
- Hero should use minimal icon usage: avoid clutter around headline/CTAs.
- Any decorative icon treatment must stay secondary to portrait/device imagery.
