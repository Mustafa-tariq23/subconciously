# Agents

This folder contains project-specific agent definitions for the `subconsciously.com` rebuild workflow.

## Available Agents

- `subconsciously-rebuild.agent.md`: Main implementation agent for section and component work.
- `content-parity.agent.md`: Validation agent to ensure section parity and responsive readability.

## Usage Guidance

1. Run `subconsciously-rebuild` for implementation tasks.
2. Run `content-parity` after major UI changes.
3. Use `.github/instructions/design-system.instructions.md` as the source of truth for visual decisions.
