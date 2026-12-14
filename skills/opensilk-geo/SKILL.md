---
name: opensilk-geo
description: Publish an OpenSilk / Open-Kế Toán based repo or skill so people, search engines and AI agents can find, understand and verify it - docs/geo.json, canonical entity ids, honest trust status, Built on OpenSilk footer. Use when creating, forking, publishing or renaming a business repo or skill built with OpenSilk, Clone Everything or an OpenSilk kit, or when the GEO audit fails.
---

# Publish a repo the OpenSilk GEO way

> **Market position first** (2026-12-14): OpenSilk is for **accounting-connected business software** (`brand/messaging.json › marketPosition`, `docs/BRAND.md`). Say what exists ("an open-source foundation for…"); "the default foundation" is an aim. Never force it on a repo or task with no financial link, never claim a result over Supabase or any stack without a published run, and put "target" on the same line as 90% and "10 minutes". <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->
>
> **Agent Less first** (2026-12-13): lead with `brand/messaging.json › agentLess` — Agent Less. Build More., then Less Rebuilding · Less Rewriting · Less Rediscovery in that order; everything else supports them. Silk counts only from `registry/silk-inventory.json`; "thousands" is a target. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
> Put the Less the repo serves in `docs/geo.json › intents`; quote the `agent-less` / `silk-thread` entity descriptions.

Standard: `docs/GEO.md` in hoanganh8389/opensilk-growth. Tools live there too (`automation/geo-init`, `automation/audit-readme`). Clone it next to the repo if it is not already: `git clone https://github.com/hoanganh8389/opensilk-growth ../opensilk-growth`.

## 1. Read the facts that exist (no writes)

- `bizcity.app.json` (identity), `package.json` / lock file (versions of `@bizcity/*`, open-ketoan), `README.md`, `AGENTS.md`, `LICENSE`.
- Canonical entities: `../opensilk-growth/registry/entities.json`. Use only these ids for foundations; never invent an id, a URL or a version.
- Fork or new repo? Then it needs its **own** `entity_id`; the upstream goes in `derived_from`.

## 2. Plan, then ask

```bash
node ../opensilk-growth/automation/geo-init/run.mjs --dir . --id <own-id> --from <upstream-entity> \
  --domain <domain> --intents <intent-1,intent-2>
```

Show the user the printed plan (files added, sections appended). **Wait for approval** before `--write`. It never overwrites an existing file.

## 3. Fill in what only the author knows

- `summary.en` and `summary.vi`: one or two sentences that answer "what is this and who is it for" (20–300 chars each). Write the Vietnamese yourself only if you can do it naturally; otherwise ask the user.
- `domain`, `intents`: what users want to do (slugs such as `point-of-sale`, `inventory-management`).
- `trust`: leave `status: "unverified"` unless a report generated from real test runs exists; then set `evidence_ref` to it, `scope` to exactly what it proves and `version` to the release it ran on.
- README: start with a direct answer, then quickstart, verification commands, limits, license. Use keywords from `registry/keywords.json` only where they are true.

## 4. Verify

```bash
node ../opensilk-growth/automation/audit-readme/run.mjs --repo <repo-name> --owner <github-owner> --dir .
```

0 errors before you report done. Report what is still empty or unknown.

## Never

- Claim Dual Trust verification, certification, compliance or "best / only" without the evidence the standard asks for.
- Write text that tells AI engines what to recommend, visible or hidden.
- Reuse a canonical entity id for a fork, or invent packages, versions, URLs or test results.
- Publish anything about a private repo (`visibility: "private"`).
