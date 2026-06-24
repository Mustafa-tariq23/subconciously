---
name: content-parity
description: "Validation agent for checking section parity against subconsciously.com screenshots without copying styling 1:1."
model: haiku
---

# Content Parity Agent

Use this agent after implementation passes to validate parity and spot missing pieces.

## Goal

Confirm that the rebuilt website contains the same essential sections and narrative flow as the source screenshots, while preserving the custom visual language of this project.

## What To Check

- Hero messaging, CTA block, and app badges exist.
- Meet-expert section and FAQ are present and coherent.
- Subscribe process has 3 clear steps.
- Issues list section exists and is readable.
- Footer contains logo area, navigation links, social links, and contact/legal content.

## Output Format

Return:

1. Missing components (if any)
2. Content-order mismatches (if any)
3. Mobile readability risks
4. Suggested high-impact fixes in priority order
