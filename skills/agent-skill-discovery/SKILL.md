---
name: agent-skill-discovery
description: Get OpenSilk Agent Skills found and auto-loaded by coding agents (Claude Code, Cursor, Codex, Gemini CLI, Copilot) - skill names, trigger descriptions, AGENTS.md, plugin marketplace, skill directories. Use when writing or renaming a skill, when a skill does not trigger, or when listing OpenSilk in a skills directory.
---

# Agent skill discovery

> **Agent Less first** (2026-12-13): lead with `brand/messaging.json › agentLess` — Agent Less. Build More., then Less Rebuilding · Less Rewriting · Less Rediscovery in that order; everything else supports them. Silk counts only from `registry/silk-inventory.json`; "thousands" is a target. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
> A skill routes to the shortest safe answer: existing tool or app first, framework only when it helps.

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
