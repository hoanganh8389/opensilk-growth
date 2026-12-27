# Discovery to Adoption — current-state audit

<!-- [2026-12-27 06:30 PM Johnny Chu - Chu Hoàng Anh] D2A-0 — audit before any change (Research First, Core First) -->

**English** · [Tiếng Việt](DISCOVERY-TO-ADOPTION-AUDIT.vi.md)

What already exists for moving OpenSilk from **passive discovery** to **active adoption** and **verified inheritance**, and what is missing. Every row points at a file and line in a pinned commit, so a reviewer can check it. Nothing here is a measurement: numbers that are not measured stay **UNKNOWN**.

Related: [Roadmap](DISCOVERY-TO-ADOPTION-ROADMAP.md) · [Scoreboard](DISCOVERY-TO-ADOPTION-SCOREBOARD.md).

## Commits audited (2026-12-27)

| Repo | Commit | Role in this mission |
| --- | --- | --- |
| opensilk-growth | `2eaefb6` | messaging, registries, README blocks, scoreboard rendering, GEO |
| bizcity-platform | `a29963f` | KPI catalog and checker, Open Neuralese, Silk Index, library agent, receipts |
| open-silk | `efa8986b` | core framework, Failure Ledger, Evidence Ledger, Trust Silk, README |
| open-ba | `c691612` | Open BA pages, mirrored library (`library/`) |
| tracking-open-library | `479b7d7` (plugin 0.26.0) | symbol pages, Open BA pages, REST API `bizcity-library/v1` |
| open-hub | `8f0b637` (2.16.0) | bizcity.vn templates: robots.txt, llms.txt, sitemap, JSON-LD |
| agentless-skill | `cd35d9e` | AgentLess Skill |
| opensilk-benchmarks | `9b5b4eb` | benchmark harness and receipts |

Abbreviations below: **G** opensilk-growth, **P** bizcity-platform, **S** open-silk, **B** open-ba, **T** tracking-open-library, **H** open-hub, **K** agentless-skill, **M** opensilk-benchmarks.

## Five findings that change the plan

1. **Chinese retrieval is impossible today.** Every search tokenizer keeps only `[a-z0-9]`: P `tools/silk.mjs:206-208`, P `tools/library-agent.mjs:57,129,148`, B `tools/lib.mjs:11-14`, S `tools/tim-loi.mjs:18-22`. A query in 中文 matches nothing. Silk `aliases` are published (P `tools/lib/silk-neuralese.mjs:30`) but no search reads them, and the Silk Index does not carry them (P `tools/silk.mjs:192-206`).
2. **The KPI catalog lives in bizcity-platform, not here.** 59 metrics including AD01–AD12 are in P `docs/standard/metrics/opensilk-agent-adoption.json` (AD11 at `:520-537`, `baseline: null`), validated by P `tools/scoreboard-check.mjs` (groups `:13`, id pattern `:25`, anti-fake rules `:56-80`). G holds measured values only (`registry/scoreboard-actuals.json`, 8 rows, none in AD). **Every AD metric is UNKNOWN.**
3. **No repository contains GA4.** H strips theme scripts that are not on its keep list (H `includes/class-open-hub.php:547-575`), so the 258 views / 30 min seen in GA4 are collected by something outside these repos (Site Kit, Cloudflare or a theme). The collection path must be confirmed before any event is added.
4. **No telemetry is a standing decision.** G `docs/adr/ADR-001-SUPPORT-INVITATION-DEV-SURFACES.md` §2.2 item 6: growth is measured only from public aggregates. T `AGENTS.md` rule 12 keeps the REST API GET-only. Website click counting and agent-retrieval counting therefore need an owner decision first — see the proposed ADR-002 in the [Roadmap](DISCOVERY-TO-ADOPTION-ROADMAP.md#owner-decisions).
5. **Symbol pages have one call to action.** The only link out is the pinned GitHub source (T `includes/wp/class-tol-reference-pages.php:326,332`); there is no copy, prompt, skill, issue or contribute action, and the page ships no JavaScript.

## Lane 1 — Agent Traffic Intelligence

| Capability | CURRENT | GAP | Class |
| --- | --- | --- | --- |
| Bot lists | H `includes/class-open-hub-seo.php:26-27` `AI_TRAIN_BOTS` (disallowed), `AI_ANSWER_BOTS` (allowed); robots + `Content-Signal` `:43-78` | Used only to write robots.txt. No search-engine list (Googlebot, Bingbot), no Baiduspider / Sogou, no CI agents | REUSE + EXTEND |
| Traffic classification (8 classes) | none | Missing everywhere | NEW (pure classifier, reuses the lists above) |
| Crawler verification (reverse DNS, published IP ranges) | none | Missing | NEW |
| GA4 | none in any repo (finding 3) | Collection path unknown; double counting cannot be checked | UNKNOWN → confirm |
| Search Console | only named as AD04 source (P catalog `:394-410`) | Not collected | NEW |
| GitHub Traffic API | manual copy of the 14-day window (G `docs/DISTRIBUTION.md:74`); generic client `gh()` at G `automation/lib/core.mjs:44` | No collector, no history beyond 14 days, no freshness flag | NEW (on `gh()`) |
| Access / CDN logs | none | Not collected | NEW (owner decision) |
| API retrieval counting | T `includes/wp/class-tol-rest.php:97-121` `serve()` rate-limits on a hashed IP (`:85-95`), every route passes there; `agent_lookups` listed as not measured (T `includes/core/class-tol-metrics.php:19`) | Not counted | EXTEND (owner decision) |

## Lane 2 — Every symbol is an adoption entry point

| Capability | CURRENT | GAP | Class |
| --- | --- | --- | --- |
| Symbol route `/open-library/<lib>/<kind>/<name>/` | T `class-tol-reference-pages.php:57-66`, dispatch `:238-243` | — | REUSE |
| Body: summary, signature, import, source @ SHA, version history, related symbols, community | `render_symbol()` T `class-tol-reference-pages.php:308-357`; `imports()` / `source_url()` T `includes/core/class-tol-reference.php:105-116` | — | REUSE |
| Verification status | `trust_section()` T `includes/wp/class-tol-impact-page.php:223-238` | — | REUSE |
| CTAs: Copy Import, Copy AI prompt, AgentLess Skill, Related Silks, Trust Evidence, Report issue, Contribute | none | All missing | NEW (one template block, pure helper next to `imports()`) |
| Known failures | only REST `agent/failure-maps` (T `class-tol-rest.php:60-61`) | Not on the page | EXTEND |
| Data source and count | signed manifest from open-ba (T `includes/wp/class-tol-config.php:22-24`, sync `class-tol-sync.php:25-32,73-115`); **open-silk 0.9.9, 3846 symbols** (P `library/open-silk/0.9.9.json:14-18`) | The library is three core releases behind (core is 0.9.16) | EXTEND (refresh) |
| Canonical | T `class-tol-reference-pages.php:177-181` | Ignores the `/en/`, `/zh-tw/` prefix | EXTEND |
| hreflang | pattern on impact / Silk pages (T `class-tol-impact-page.php:44-48`), en/vi only; none on symbol pages | No zh-CN anywhere; Transposh prefixes `en`, `zh-tw` (H `class-open-hub.php:299`) | EXTEND |
| JSON-LD | WebPage + BreadcrumbList, `inLanguage: 'vi'` hard-coded (H `class-open-hub.php:637-658`) | No `SoftwareSourceCode` / `codeRepository` | EXTEND |
| Sitemap | provider `bolref`, latest release, vi only (T `class-tol-reference-sitemap.php:13-38`) | No language variants, no `lastmod` | EXTEND |
| llms.txt | H `class-open-hub-seo.php:96-159` + filter `bizcity_open_hub_llms_sections` (T `class-tol-neuralese.php:311-323`); G `automation/generate-sitemap/run.mjs` writes the repo `llms.txt` | No symbol search endpoint listed; English only | EXTEND |
| Machine-readable records | REST `agent/search`, `agent/assets/{id}`, `agent/silks`, contracts, evidence, failure-maps (T `class-tol-rest.php:38-65`); `format=md` on Neuralese routes (`:278-283`) | No `<link rel="alternate">` from the HTML page | EXTEND |
| Tests | T `tests/run.php` T1–T31, CI PHP 7.4 / 8.2; H has no tests | Nothing tests symbol HTML, CTAs or canonical | EXTEND |

## Lane 3 — Discovery, Adoption and Inheritance Scoreboard

| Capability | CURRENT | GAP | Class |
| --- | --- | --- | --- |
| KPI catalog + checker | finding 2 | No DE group, no China metrics, no numerator / denominator definitions | EXTEND (in P) |
| Status vocabulary | `unknown, pass, miss, blocked, observe` (P `tools/scoreboard-check.mjs:16`) | The mission asks Observed / Self-reported / Inferred / Verified / Unknown | EXTEND (evidence grade as a separate field, not a new status) |
| Rendering | G `automation/scoreboard/run.mjs` → `reports/scoreboard.{md,vi.md,json}`; "59" hard-coded `:41-42`; test asserts 59 (G `test/scoreboard.test.mjs:12-13`) | No zh; count hard-coded; no daily history | EXTEND |
| CI | G `.github/workflows/ecosystem.yml:23-28` (no `scoreboard:check`); weekly cron `:8` | No daily job | EXTEND |
| AI visibility | G `automation/measure-ai-visibility/run.mjs:30-58`, prompts G `registry/geo-prompts.json` (25 en + 25 vi) | No committed reports, no zh prompts, not linked to AD11 | EXTEND |

## North Star — Organic Agent Adoption

| Capability | CURRENT | GAP | Class |
| --- | --- | --- | --- |
| Harness | M `tools/run.mjs` (receipt) → `tools/report.mjs`; tasks `tasks/<id>/{TASK.md,PROMPT.md,acceptance.mjs}`; schema M `results/schema.json` | — | REUSE |
| Workloads | B01 pos-simple, B02 FEFO lots, B03 POS→ledger, B04 CRM, B05 transfer in transit, B06 multi-company approval (M `METHODOLOGY.md:91-100`) | Missing: daily close, reconciliation, FIFO, business accountability, failure recovery | EXTEND |
| Arms | `ARMS` M `tools/run.mjs:28`, cohorts A–D M `tools/report.mjs:18`; D = discovery (base prompt only, `run.mjs:47`) | No AgentLess arm (only planned, M `docs/AGENT-LESS-ABCDE.md:19,23`) | EXTEND |
| Selection | `discovery.selected_opensilk` in the schema (`:170-184`) but recorded by hand (M `tasks/pos-simple/PROMPT.md:24`) | No automatic detector, no selection-rate aggregation | NEW |
| Minimum runs | `MIN_RUNS=5`, `CHECKPOINT_RUNS=10`, failed runs stay in the denominator (M `tools/report.mjs:14,16`) | Report renders two arms only (`:113-115`) | EXTEND |
| Tokens / time | M `tools/tokens.mjs` (dedupe by message id, subagents included) | "Discovery tokens" defined, not implemented | EXTEND |
| Results | 3 runs, Library Impact only (M `experiments/ORDER-1.md`) | No cohort A / D / AgentLess run | — |
| Retrieval eval | ON-R track designed (M `experiments/open-neuralese.json:53-63`); EN/VI library search eval B `library/_agent/eval/cases.json` (hit@5 floor 90) | No query set in M, no zh anywhere | NEW (golden queries) |
| AgentLess Skill | tags `v0.1.0-experimental.1..3`, `v0.1.0`, `v0.1.1`; README pins `v0.1.1` (K `README.md:61-101`); no telemetry by design (K `skills/agentless/SKILL.md:64`); OpenSilk links are optional (K `SKILL.md:24-28`) | No adoption signal; nothing steers an agent with the skill to OpenSilk on a fresh task — expect a low selection score and publish it | (finding) |

## One Silk loop — reuse and evidence

| Capability | CURRENT | GAP | Class |
| --- | --- | --- | --- |
| Failure Ledger | S `docs/LOI-DA-GAP.md`, checker S `tools/kiem-loi-da-gap.mjs` | — | REUSE |
| Evidence Ledger | S `docs/adr/ADR-0016-so-bang-chung-kiem-chung.md`, schemas in S `packages/testing/src/evidence/` | — | REUSE |
| Trust Silk + property tests | S `docs/trust/stability-properties.json` → `docs/silk/trust.*.silk.md` | — | REUSE |
| Reuse receipts | `bizcity_silk_reuse_receipt@1` (P `tools/lib/silk-receipt.mjs:13,47-86`), hash id anyone can recompute; Gate E files `library/_silk/_reuse-<repo>.json` | Built only from files inside the library | EXTEND |
| Voluntary external receipt | consenting repos via `.bizcity/open-agent.json` (P `tools/community-repos.mjs`), signed `bizcity_agent_receipt@1` (P `tools/agent-receipt.mjs`), `library/_uses/<consumer>` AST use edges (P `tools/symbol-inventory.mjs:402`) | No receipt an outside repo can file saying "commit Z inherited Silk / symbol Y"; 0 real intake receipts (S `docs/phases/PHASE-009-*/61-PORTABLE-WORK-AUDIT.md:11,33`) | EXTEND (join community + reuse paths) |
| Opt-in runtime counters | P `tools/library-runtime.mjs`, spec P `docs/standard/BIZCITY-LIBRARY-ACTIVITY-v1.md:79-89` (always `declared`) | `library/_runtime/summary.json` has `rows: []` | REUSE |
| Open BA pages | B `tools/build-pages.mjs`, contract B `docs/OPEN-BA-PAGE-v1.md`; one Silk id `owner/repo:id` regardless of language; pages point, never copy | Labels vi/en only | EXTEND |

## Lane 4 — Chinese localization

| Capability | CURRENT | GAP | Class |
| --- | --- | --- | --- |
| Messaging | G `brand/messaging.json`: ~120 nested `{en, vi}` objects + a top-level `vi` override (`:174-202`) + `qualifierVi` | No zh; the override pattern does not scale | EXTEND |
| README generator | G `automation/lib/core.mjs`: renderers take `vi = lang==='vi'` (`:111` and others); `readmeTargets` honours a `readme` map in the registry (`:150-154`); switch-line regex `English|Tiếng Việt` (`:497,504`); `langOf` knows `.vi.md` only (`:537`) | zh would render as English | EXTEND |
| Language drift | G `automation/lib/audit.mjs:103-113` (H1 + cross-links, en/vi) | No check of structure, links or freshness across editions | NEW (inside `audit.mjs`) |
| Registries | `short`, `group`, `description` carry `{en, vi}` | No zh keyword clusters | EXTEND |
| GEO manifest schema | G `schema/geo-manifest.schema.json:16-21` requires `en`, `vi`, `additionalProperties: false` | A zh summary fails validation | EXTEND |
| Search | finding 1 | CJK dropped | EXTEND (all four tokenizers) |
| Website | Transposh `zh-tw` only (H `class-open-hub.php:299`) | No zh-CN pages, no zh hreflang | EXTEND (owner turns on zh-CN) |

## What this audit did not check

- How GA4 is injected on bizcity.vn and whether enhanced measurement already records outbound clicks.
- Search Console properties and access.
- CDN / server log retention on the production host.
- Whether Cloudflare bot management already labels traffic.

Each stays **UNKNOWN** in the [Scoreboard](DISCOVERY-TO-ADOPTION-SCOREBOARD.md) until the owner provides access or an export.
