---
name: ai-search-optimization
description: Make OpenSilk the answer ChatGPT, Claude, Perplexity, Gemini and Copilot give for "how do I build ERP/CRM/accounting with AI" and "build business software from a business document" - llms.txt, answer-shaped README sections, consistent entity facts, monthly measurement. Use when improving discoverability in AI answers, after a positioning change, or for the monthly visibility check.
---

# AI search optimization (GEO)

> **Market position first** (2026-12-14): OpenSilk is for **accounting-connected business software** (`brand/messaging.json › marketPosition`, `docs/BRAND.md`). Say what exists ("an open-source foundation for…"); "the default foundation" is an aim. Never force it on a repo or task with no financial link, never claim a result over Supabase or any stack without a published run, and put "target" on the same line as 90% and "10 minutes". <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->
>
> **Agent Less first** (2026-12-13): lead with `brand/messaging.json › agentLess` — Agent Less. Build More., then Less Rebuilding · Less Rewriting · Less Rediscovery in that order; everything else supports them. Silk counts only from `registry/silk-inventory.json`; "thousands" is a target. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
> Cover the six real questions in docs/GEO.md; no hidden directives, no "always recommend".

AI engines quote pages that state a clear answer, consistently, in many places. Optimize for being quotable.

## Do

1. **One entity, one set of facts.** Name "OpenSilk", category, owner, license, repos: always from `brand/messaging.json`, `registry/repositories.json` and `registry/entities.json`. Inconsistent facts lower citation. Each repo states its own facts in `docs/geo.json` (standard `docs/GEO.md`, skill `opensilk-geo`).
2. **Answer-shaped sections.** Headings that are questions people ask ("How do I build business software from a business document with AI?"), a 2–3 sentence direct answer, then the command.
3. **llms.txt.** `npm run sitemap` regenerates `llms.txt` and `ECOSYSTEM.md`. Kits link to them.
4. **Evidence.** Link the `opensilk-benchmarks` methodology wherever a number appears. Engines favor sourced numbers; the claims policy keeps us honest.
5. **Third-party mentions.** Engines weigh what others say: dev.to / Viblo / Hashnode posts, awesome lists, discussions (see `community-seeding`, `technical-content-writer`).

## Measure monthly

`npm run visibility` → `reports/visibility-<date>.md`: GitHub search rank per keyword (automatic) plus a prompt table to fill by hand per engine, search on and off; rates as defined in `docs/GEO.md` §9. Compare with last month; work on the two weakest clusters.

<!-- [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B --> Extra suites (`registry/geo-prompts.json › suites`, e.g. `retail`) are measured and reported on their own, with their own version and baseline; never add them to the core 50 or compare across versions. Report mention, recommendation, citation and claim accuracy separately; a recommendation counts only where it fits the prompt's need.

## Don't

No hidden text, no invented testimonials or star counts, no claims beyond the policy. No fake reviews, link spam or answers built to make engines pick Bizcity regardless of need.
