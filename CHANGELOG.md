# Changelog

## 2026-12-06 — Positioning: growth owns marketing direction <!-- [2026-12-06 03:42 PM Johnny Chu - Chu Hoàng Anh] POSITIONING -->

- Owner decision: **opensilk-growth owns marketing and communication direction** (vision, mission, values, value statement, publishable numbers); **bizcity-platform owns technical direction** (standards, contracts, conformance); **opensilk-benchmarks owns proof**. Stated in README, AGENTS, STRATEGY and the new `docs/POSITIONING.md` (+ `.vi.md`).
- Vision changed to **"Anyone can build and own trustworthy software with AI."** / "Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy." Mission, thesis, North Star and maxim unchanged. The scoreboard block heading now carries the keyword "AI-built business applications".
- `brand/messaging.json`: `positioning` (values, principles), `timeTargets` (time to first working version by software type, three arms: from scratch, OpenSilk without skill, OpenSilk with skill — **targets, not measured**, quoting rules), `showcase` (open-ketoan, open-cake, open-kiot, skills).
- `skills/technical-content-writer`: quote `docs/POSITIONING.md`; time figures always as the whole table with the qualifier, never "% saved".

## 2026-12-05 — Vision + public Agent Adoption Scoreboard <!-- [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 -->

- `brand/messaging.json`: `vision`, `mission`, `thesis`, `northStar`, `maxim` (EN + VI), from the Bizcity Agent-Centric Strategy confirmed 2026-12-05 (canonical in bizcity-platform). Headline and tagline unchanged.
- `registry/keywords.json`: cluster `agent-centric` (primary "AI-built business applications") targeting every registered repo.
- `registry/scoreboard-actuals.json` + `automation/scoreboard/run.mjs` (`npm run scoreboard`): renders `reports/scoreboard.md` / `.vi.md` (all 59 metrics, unknown rows visible) and `reports/scoreboard.json`; actuals validated by bizcity-platform `tools/scoreboard-check.mjs` (no fake numbers).
- New README block `scoreboard` in every profile (vision, mission, North Star D90 / D365 targets labelled as targets, link to the live scoreboard). Repos pick it up with `npm run blocks`.
- `docs/STRATEGY(.vi).md`: vision, mission, North Star, Zero Friction eight levels, four adoption levels, SEO in three dimensions; Metrics points to the scoreboard. `llms.txt` gains a "Vision and scoreboard" section.

## 0.1.0 — 2026-11-29

- Canonical value statement and claims policy (`brand/messaging.json`, EN + VI).
- Registries: repositories (roles, descriptions, topics, file profiles), keyword clusters, skills.
- Automation: `audit-readme`, `readme-blocks`, `sync-metadata`, `discover-repositories`, `validate-skills`, `generate-sitemap`, `measure-ai-visibility`.
- Reusable GitHub workflow `repo-seo.yml`; weekly `ecosystem.yml`.
- Seven growth skills; strategy (EN + VI); generated `llms.txt` and `ECOSYSTEM.md`.
