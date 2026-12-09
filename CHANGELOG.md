# Changelog

## Unreleased <!-- [2026-12-06 11:01 PM Johnny Chu - Chu Hoàng Anh] GEO-1 -->

- 2026-12-09 <!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> Strategic memory for retail leadership (owner decision 2026-12-09, spec GROWTH-RETAIL-100K revision 2, PR A of 4). `brand/messaging.json › retailLeadership` (EN + VI): positioning, the owner's three-pillar card and positioning message, each pillar with its status (`owner_reported` / `target`) and the wording allowed in public now; targets (first choice = strategic positioning, 100,000 orders/day = target), differentiators (GitHub sector star rank, license-fee scope, production experience) without evidence refs yet; proof tiers T0–T4. `docs/RETAIL-LEADERSHIP.md` (+ `.vi.md`): two tiers, five claims never mixed, what counts as 100,000 orders per day, the sector star-ranking method, case files, "0 VND" scope, where the message goes, plan for PR B–D. Linked from POSITIONING, STRATEGY, RED-THREAD; AGENTS.md loads it before any positioning or content task. The platform North Star is unchanged. Test `test/retail-leadership.test.mjs`.

- 2026-12-08 <!-- [2026-12-08 08:16 PM Johnny Chu - Chu Hoàng Anh] RED-THREAD --> The red thread: `docs/RED-THREAD.md` (+ `.vi.md`) and `brand/messaging.json › redThread` — "Correct books. Your own data." / "Sổ đúng. Dữ liệu của mình."; roles (OpenSilk = foundation framework, open-ketoan = where Dual Trust becomes real, owner 2026-12-08); a sourced pain map of accounting software in Vietnam 2026 (Circular 99, end of the lump-sum tax, cash-register e-invoices, data protection law, Decree 20/2026 shared accounting software, AI accounting errors) with what we have and must not claim; message house, audience angles, topic clusters, the five-question test. Seven supporting phrases added to the `accounting` keyword cluster.

- 2026-12-08 <!-- [2026-12-08 08:01 PM Johnny Chu - Chu Hoàng Anh] GEO-2 --> GEO prompt suite and FAQ. `registry/geo-prompts.json`: the fixed suite of docs/GEO.md §9 (50 non-brand prompts EN + VI in NiubiGEO's categories, 6 brand prompts, mention names / URLs), checked by `automation/lib/geo-prompts.mjs`; `npm run visibility -- --niubigeo` writes import batches to `reports/niubigeo/`. New README block `faq` (`messaging.json › faq`, 7 questions EN + VI: what it is, what to build, vs Odoo / ERPNext, vs vibe coding from scratch, Vietnamese accounting, agents, cost and license), enabled per repo with `extraBlocks` (open-silk, open-ketoan). `registry › readme` declares a repo's README languages: open-ketoan README.md = vi, README.en.md = en, so its generated blocks now render in Vietnamese in README.md and in English in README.en.md (footer / contact no longer bilingual there); the keyword check reads the English README.

- 2026-12-07 <!-- [2026-12-07 08:35 PM Johnny Chu - Chu Hoàng Anh] OWNER-CONTACT --> Owner rule: every README of the owner's repositories ends with the owner contact (generated block `contact`, `messaging.json › contact`) under the footer — 100 % of the repos, private ones included. Added to every profile except `business` (repos someone else made from a kit); the audit requires it in registered repos, private ones included.
- 2026-12-07 <!-- [2026-12-07 08:19 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 --> ADR-001 accepted (step 3–4): the generated README footer now carries one support line, `⭐ Star OpenSilk on GitHub · Report an issue`. Owner: every star points to **open-silk** (`support.starRepo`); the issue link stays on the repo itself. `docs/geo.json › support.repository` accepts open-silk; a README-only invitation (`surfaces: ["readme"]`) needs no off switch.

- 2026-12-07 <!-- [2026-12-07 04:25 PM Johnny Chu - Chu Hoàng Anh] README-PITCH --> New opt-in README block `pitch` (`brand/messaging.json › pitch`, EN + VI): after the headline, plain words in order: the questions every project hits (running, users and permissions, extending, data, trustworthy figures, connecting and owning apps) → how the foundation answers them → measured numbers (capability counts computed from `capabilities`; core trust check and test files dated 2026-12-07) → skills and related projects. Not limited to ERP. Used by open-silk (`--blocks pitch`).

- **Trust-First positioning** <!-- [2026-12-07 11:34 AM Johnny Chu - Chu Hoàng Anh] TRUST-FIRST -->: category "The Trust-First AI-Native Business Application Framework" (not limited to ERP); headline "Start with 90% done. Build with Dual Trust." (90% = target); new description and core point (AI does not rebuild the foundation, people do not need to be technical experts, skills carry it) in `brand/messaging.json` and `docs/POSITIONING.md` (+ VI). The value block of every README changes with `goals`.
- `brand/messaging.json › capabilities` (20 framework capabilities, status checked against open-silk `3c79fa6`: 13 available, 6 partial, 1 in a separate repo) and `› dualTrust` (Technical Trust · Business Trust); new generated README block `capabilities` (`--blocks capabilities`).

- ADR-001 (+ `.vi.md`): support invitation only on developer / IT surfaces (CLI, inspector, error details, self-check, README), a plain link, once, dismissible, off switch `OPENSILK_NO_SUPPORT=1`, no OAuth / star check / telemetry. <!-- [2026-12-07 11:01 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 -->
- `brand/messaging.json › support`: EN + VI wording (short, long, hide, star, issue, thanks) and the allowed surfaces.
- `docs/geo.json › support` (schema + `automation/lib/geo.mjs`): surfaces limited to developer / IT, `repository` must be the canonical upstream, the off switch must be documented; never reads stars.

- GEO trust-claim check ignores link targets and inline code (a link to `docs/DUAL-TRUST.vi.md` next to `verified` is not a claim).
- A Vietnamese-first repo may pair `README.md` with `README.en.md` instead of `README.vi.md`.

## 0.2.0 — 2026-12-06 — GEO standard v1 <!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 -->

- `docs/GEO.md` (+ `.vi.md`): the owner's GEO draft adopted onto the existing tooling. Publishing policy only, no runtime part.
- `registry/entities.json`: canonical entities (Bizcity, Bizcity Platform, OpenSilk, Open-Kế Toán, Clone Everything, Dual Trust, UAR, OpenSilk Agent Skills): stable id, aliases, real URL, one EN + VI description. `llms.txt` gains an "Entities" section.
- `schema/geo-manifest.schema.json` (`opensilk_geo@1`): `docs/geo.json` per repo, the publishing facts `bizcity.app.json` does not hold (summary EN + VI, domain, intents, foundations with versions, trust status + evidence, visibility).
- `automation/lib/geo.mjs`, wired into `audit-readme`: manifest shape, foundations resolve to entities, trust status needs evidence + scope, identity agrees with `bizcity.app.json`, no Dual Trust / certification claims without `verified`, no text steering AI engines (visible or hidden). Registry repos: advisory (warnings) unless `geo: "enforce"`; repos outside the registry (forks, business repos): enforced, profile `business` (README, AGENTS, LICENSE, `docs/geo.json`, generated footer).
- `audit-readme --owner` and the reusable `repo-seo.yml` pass the repository owner: a fork is audited by its own `docs/geo.json` and must not wear the upstream's entity id (`derived_from` instead).
- `automation/geo-init`: bootstraps `docs/geo.json`, SEO workflow, `CITATION.cff`, an AGENTS.md "Publishing (GEO)" section and the footer from files that exist; dry run by default, never overwrites, never invents a translation, version or trust status.
- Skill `opensilk-geo` (builder, mirrored to opensilk-skills). `ai-search-optimization` points to it; `measure-ai-visibility` records search on/off and the per-response codes behind the mention / recommendation / citation / claim-accuracy rates.
- This repo: `docs/geo.json`, `CITATION.cff`, `geo: "enforce"`.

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
