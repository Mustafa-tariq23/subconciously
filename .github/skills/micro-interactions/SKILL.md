---
name: micro-interactions
description: "Add polished hover states, transitions, click feedback, loading states, and entrance animations that make a UI feel alive and premium. Use when making components interactive, adding motion to page elements, building skeleton loaders, scroll-triggered reveals, or any animation work. Covers Tailwind transitions, CSS keyframes, and Framer Motion patterns. Prevents static, lifeless interfaces."
argument-hint: 'Element or interaction to animate, e.g. "card hover" or "page entrance" or "button press"'
---

# Micro-Interactions Skill

The difference between a UI that feels "built" and one that feels "designed" is motion. Every interactive element should give feedback; every entrance should feel intentional; every state change should transition.

---

## The Interaction Checklist

For every interactive element, check:

- [ ] **Rest → hover**: visible change (not just cursor)
- [ ] **Hover → active/press**: tactile scale or brightness feedback
- [ ] **Loading state**: skeleton or spinner (never a blank space)
- [ ] **Entrance**: elements don't snap into existence — they arrive
- [ ] **Exit**: modals/drawers slide out; they don't vanish

---

## Transition Defaults

Always include `transition-all duration-200 ease-out` as the base. Adjust per element:

| Interaction           | Duration | Easing        |
| --------------------- | -------- | ------------- |
| Hover colour/bg       | `150ms`  | `ease-out`    |
| Hover translate/scale | `200ms`  | `ease-out`    |
| Modal/drawer open     | `300ms`  | `ease-out`    |
| Modal/drawer close    | `200ms`  | `ease-in`     |
| Page entrance         | `400ms`  | `ease-out`    |
| Glow/shadow change    | `300ms`  | `ease-in-out` |

```tsx
// Standard interactive class bundle
className = "transition-all duration-200 ease-out";
```

---

## Hover Patterns

### Lift + border reveal (cards)

```tsx
className="
  hover:-translate-y-1
  hover:border-[#7A5AE6]/40
  hover:shadow-[0_8px_32px_rgba(122,90,230,0.15)]
  transition-all duration-200
"
```

### Glow intensify (CTA button)

```tsx
className="
  shadow-[0_0_24px_rgba(230,74,135,0.22)]
  hover:shadow-[0_0_40px_rgba(230,74,135,0.40)]
  hover:brightness-110
  transition-all duration-200
"
```

### Chevron/arrow nudge (link rows)

```tsx
// Parent has `group`, icon has:
className = "group-hover:translate-x-1 transition-transform duration-150";
```

### Background pulse (featured card)

```tsx
className="
  bg-white/[0.035]
  hover:bg-white/[0.075]
  transition-colors duration-200
"
```

---

## Press / Click Feedback

Add to every clickable element:

```tsx
active:scale-[0.97] active:brightness-90
```

For icon buttons (smaller targets):

```tsx
active: scale - [0.92];
```

---

## Loading States

### Skeleton (match exact layout of the real content)

```tsx
// Skeleton shimmer utility — add to globals.css
// @keyframes shimmer { from { background-position: -200% 0 } to { background-position: 200% 0 } }
// .skeleton { background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.09) 50%, rgba(255,255,255,0.04) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }

<div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6 space-y-4">
  <div className="h-4 w-1/3 rounded-full skeleton" />
  <div className="h-8 w-2/3 rounded-lg skeleton" />
  <div className="h-3 w-full rounded-full skeleton" />
  <div className="h-3 w-5/6 rounded-full skeleton" />
</div>
```

Add to `globals.css`:

```css
@keyframes shimmer {
  from {
    background-position: -200% 0;
  }
  to {
    background-position: 200% 0;
  }
}
.skeleton {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.04) 25%,
    rgba(255, 255, 255, 0.09) 50%,
    rgba(255, 255, 255, 0.04) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}
```

### Spinner (for actions)

```tsx
<div className="w-4 h-4 rounded-full border-2 border-white/[0.15] border-t-[#7A5AE6] animate-spin" />
```

---

## Entrance Animations

### CSS keyframes (add to globals.css)

```css
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-fade-up {
  animation: fade-up 0.4s ease-out both;
}
.animate-fade-in {
  animation: fade-in 0.3s ease-out both;
}
.animate-scale-in {
  animation: scale-in 0.25s ease-out both;
}
```

### Staggered list items

Use CSS `animation-delay` for a cascade effect:

```tsx
{
  items.map((item, i) => (
    <div
      key={item.id}
      className="animate-fade-up"
      style={{ animationDelay: `${i * 60}ms` }}
    >
      {/* card content */}
    </div>
  ));
}
```

### Framer Motion (when installed)

```tsx
import { motion } from 'framer-motion'

// Standard entrance
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, ease: 'easeOut' }}
>

// Staggered children
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } } }

<motion.ul variants={container} initial="hidden" animate="show">
  {items.map(i => <motion.li key={i.id} variants={item}>...</motion.li>)}
</motion.ul>
```

---

## Modal / Drawer Transitions

### Modal (scale + fade)

```tsx
// Overlay
<div className="animate-fade-in fixed inset-0 bg-black/60 backdrop-blur-sm" />
// Panel
<div className="animate-scale-in rounded-3xl border border-white/[0.08] bg-[#1A0E30] shadow-2xl p-8" />
```

### Bottom Sheet / Drawer (slide up)

```css
@keyframes slide-up {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
.animate-slide-up {
  animation: slide-up 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}
```

---

## Number / Counter Animations

For metric/stat cards, count up on mount using a simple hook:

```tsx
function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setValue(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return value;
}
```

---

## Reduced Motion

Always respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  .animate-fade-up,
  .animate-fade-in,
  .animate-scale-in,
  .animate-slide-up,
  .skeleton {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

Or in Tailwind: use `motion-reduce:transition-none motion-reduce:animate-none` on animated elements.

---

## What to Avoid

| Avoid                                              | Use instead                                                 |
| -------------------------------------------------- | ----------------------------------------------------------- |
| No hover state                                     | At least colour + translate change                          |
| `transition-all duration-500` (too slow for hover) | `duration-150`–`duration-200` for hover                     |
| Elements popping in instantly                      | `animate-fade-up` with stagger                              |
| `opacity-0` on hover (invisible!)                  | `hover:opacity-80` only for disabled feel, never as a hover |
| Generic `animate-bounce`                           | Custom keyframes that match the design language             |
| Animations without `animation-fill-mode: both`     | Always use `both` to prevent flash-of-unstyled              |

---

## Subconsciously Rebuild Notes

- FAQ interactions must animate open/close with height + opacity transitions, not abrupt toggles.
- Store badge CTAs should have subtle hover lift and clear press feedback, especially on mobile.
- Testimonial quote cards should stagger in when section enters viewport.
- Mobile menu icon/button should animate between open and closed states.
- Keep motion restrained in hero: one entrance cascade is enough.
