---
name: agent-skill-discovery
description: Get OpenSilk Agent Skills found and auto-loaded by coding agents (Claude Code, Cursor, Codex, Gemini CLI, Copilot) - skill names, trigger descriptions, AGENTS.md, plugin marketplace, skill directories. Use when writing or renaming a skill, when a skill does not trigger, or when listing OpenSilk in a skills directory.
---

# Agent skill discovery

An agent picks a skill from its `description` alone. Discovery is mostly writing that line well.

## Description formula

`<Outcome in the user's words> on OpenSilk (<what is reused>). Use when <phrases users actually type>; <what it does not do>.`

- Lead with the job ("Build a CRM…", "Post POS sales to a ledger…"), not the brand.
- Include the nouns users type: ERP, POS, CRM, inventory, accounting, kế toán, bán hàng.
- `name` is lowercase-hyphen and equals the folder (`automation/validate-skills` enforces it).
- ≤ 1024 chars; keep it under ~400 so it survives truncation in skill lists.

## Where agents look

| Agent | Mechanism | OpenSilk source |
| --- | --- | --- |
| Claude Code | `.claude/skills/<name>/SKILL.md`, `~/.claude/skills`, plugin marketplaces | `opensilk-skills` (`/plugin marketplace add hoanganh8389/opensilk-skills`), kit `install-skill` |
| Codex, Gemini CLI, Copilot agent | `AGENTS.md` / `GEMINI.md` / `.github/copilot-instructions.md` | each kit's AGENTS.md points at its skill |
| Cursor | `.cursor/rules/*.mdc` | `opensilk-skills` install command |

## Checklist

1. Each skill's home is in `registry/skills.json`; mirrors stay identical (`npm run skills`).
2. Test triggering: in a fresh agent session type three real requests ("làm app bán hàng có kho", "build a CRM with a WhatsApp inbox", "post Shopify orders to accounting") and check the skill loads. Fix the description on a miss.
3. List the skills where agents and humans browse: the `opensilk-skills` README index, awesome lists for Claude Code skills / Cursor rules (see `community-seeding`).
