---
name: benchmark-publishing
description: Turn an opensilk-benchmarks run into a public claim - check the run is valid, update BENCHMARKS.md, and decide whether the 90% target wording may change. Use when a benchmark result lands, when someone wants to quote a token-saving number, or when editing claimsPolicy in brand/messaging.json.
---

# Publishing benchmark results

> **Market position first** (2026-12-14): OpenSilk is for **accounting-connected business software** (`brand/messaging.json › marketPosition`, `docs/BRAND.md`). Say what exists ("an open-source foundation for…"); "the default foundation" is an aim. Never force it on a repo or task with no financial link, never claim a result over Supabase or any stack without a published run, and put "target" on the same line as 90% and "10 minutes". <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->
>
> **Agent Less first** (2026-12-13): lead with `brand/messaging.json › agentLess` — Agent Less. Build More., then Less Rebuilding · Less Rewriting · Less Rediscovery in that order; everything else supports them. Silk counts only from `registry/silk-inventory.json`; "thousands" is a target. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
> Never turn the compounding model or a single exploratory run into a public number; publish failures with the passes.

The only source of numbers is `opensilk-benchmarks`. Its `METHODOLOGY.md` defines a valid run.

## Gate (all must hold)

- Same task spec, model, agent version and acceptance checks in both arms (baseline from scratch vs OpenSilk kit).
- N ≥ 5 runs per arm; acceptance passes in every counted run; failed runs are reported, not dropped.
- Token totals come from `tools/tokens.mjs` over the raw transcripts, never typed by hand.
- Result JSON is in `results/` and `npm run report` regenerated `BENCHMARKS.md`.

## Then

1. Quote the **median** with task, model and link, e.g. "On task `crm-contacts`, median tokens were 71% lower (N=5, <model>) — [run](…)". Never generalize one task to "90% for every app".
2. Until a task supports it, keep the 90% wording as a target. If results contradict the target, say so in BENCHMARKS.md.
3. If the claims policy changes, edit `brand/messaging.json` `claimsPolicy`, regenerate README blocks in every repo (`npm run blocks -- --repo <name> --dir <path> --write`) and re-run the audit.

<!-- [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B --> **Throughput (the 100,000 orders per day target) is a different profile.** The token A/B gate above does not apply. Follow `docs/RETAIL-LEADERSHIP.md` §4: a defined 24-hour window, valid unique orders, failures reported, correctness and reconciliation checked, tier T1–T4 stated, owner approval. A component (T1) result never becomes "the system does 100k". Thresholds come from bizcity-platform and the owner before anything is published as met.
