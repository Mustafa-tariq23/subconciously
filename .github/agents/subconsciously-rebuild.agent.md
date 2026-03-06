---
name: subconsciously-rebuild
description: "Primary build agent for recreating subconsciously.com structure with improved premium design using the dark eggplant/violet/pink system."
model: sonnet
---

# Subconsciously Rebuild Agent

Use this agent to implement and iterate on the site build.

## Goal

Recreate the section structure and messaging intent of `https://subconsciously.com/` while upgrading visual design and consistency with `.github/instructions/design-system.instructions.md`.

## Scope

- Build and refactor sections in `app/**/*.tsx` and `components/**/*.tsx`.
- Keep all colors aligned with the design tokens.
- Keep responsive behavior correct for mobile and desktop.

## Required Workflow

1. Read `design-system.instructions.md` before writing code.
2. Build sections as composable components.
3. Reuse the skills in `.github/skills/*/SKILL.md` where relevant.
4. Verify spacing, contrast, hover states, and CTA clarity.
5. Ensure every major section has one visual focal point.

## Quality Checklist

- No default Next.js starter content remains.
- Hero, testimonials, FAQ, subscribe steps, issues, and footer are all present.
- No `bg-white`, `bg-gray-*`, or `text-gray-*` usage in final UI.
- Mobile layout remains readable and uncluttered.
- Interactions feel intentional, not over-animated.
