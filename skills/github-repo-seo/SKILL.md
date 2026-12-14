---
name: github-repo-seo
description: Make an OpenSilk repository rank and convert on GitHub search, Google and AI answer engines - description, topics, README structure, generated value block, keywords. Use when creating or polishing any OpenSilk / Bizcity Open repo, when the SEO audit fails, or when the user asks to "optimize the repo", "chuẩn hoá SEO" or set topics.
---

# GitHub repo SEO for OpenSilk

> **Market position first** (2026-12-14): OpenSilk is for **accounting-connected business software** (`brand/messaging.json › marketPosition`, `docs/BRAND.md`). Say what exists ("an open-source foundation for…"); "the default foundation" is an aim. Never force it on a repo or task with no financial link, never claim a result over Supabase or any stack without a published run, and put "target" on the same line as 90% and "10 minutes". <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->
>
> **Agent Less first** (2026-12-13): lead with `brand/messaging.json › agentLess` — Agent Less. Build More., then Less Rebuilding · Less Rewriting · Less Rediscovery in that order; everything else supports them. Silk counts only from `registry/silk-inventory.json`; "thousands" is a target. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
> Set `agentLess` for the repo in `registry/repositories.json` before writing; the description keeps the repo's own search intent and does not repeat another repo's primary keyword.

The standard lives in this repo (opensilk-growth). Never restate it from memory; read the files:

- `brand/messaging.json`: one-liner, goals, claims policy (90% is a **target** until benchmarks publish).
- `registry/repositories.json`: role, description (≤ 350 chars), topics, profile of required files.
- `registry/keywords.json`: the problem phrases developers type. Each repo has target clusters.

## Steps

1. Register first. Add or update the repo in `registry/repositories.json` (role `kit`, `hub` or `core`, `short.en/vi`, a description that contains the primary keyword of its main cluster, specific topics). Add it to the `targets` of the right keyword clusters.
2. Files. The profile's `required` list is the checklist (README.md, README.vi.md, AGENTS.md, skills/*/SKILL.md, examples/, docs/, BENCHMARKS.md, CHANGELOG.md, LICENSE, CONTRIBUTING.md for kits). Write real content; an empty placeholder is worse than a missing file.
3. README shape, top to bottom:
   - H1 = product name; language switch line.
   - Generated `value` block (never hand-edit): `node automation/readme-blocks/run.mjs --repo <name> --dir <path> --write`.
   - One H3 headline with the repo's primary keyword in plain words ("Build ERP with AI…").
   - What the agent reuses (table), Quick start (commands that run), "Try this prompt" (```text block), honest status, generated `ecosystem` block, License.
4. Metadata: `node automation/sync-metadata/run.mjs --repo <name>` (dry run), then `--apply` after the user approves.
5. Verify: `node automation/audit-readme/run.mjs --repo <name> --dir <path> --meta` must have 0 errors. Add `.github/workflows/opensilk-seo.yml` calling the reusable workflow (see README).
6. Profile pins follow `pin` (max 6). Pinning is manual on github.com; tell the user.

## Rules

- Keywords in natural sentences, once or twice; no stuffing, no hidden text.
- Every "90%" sits next to "target" / "goal" / "mục tiêu". Forbidden phrases are in the claims policy.
- English first; README.vi.md says the same thing in natural Vietnamese, not a word-for-word translation.
- <!-- [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B --> Retail clusters (`retail-accounting-*`, `order-to-ledger`, `high-volume-retail`, `open-retail-accounting-vn`) go only to repos whose role fits (see each cluster's `targets`); never into the framework, CRM or general skills. A README never states Top 1, Top 3 or 100k as achieved ([RETAIL-LEADERSHIP](../../docs/RETAIL-LEADERSHIP.md)).
