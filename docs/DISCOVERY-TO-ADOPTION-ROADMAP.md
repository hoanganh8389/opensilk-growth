# Discovery to Adoption — roadmap

<!-- [2026-12-27 06:33 PM Johnny Chu - Chu Hoàng Anh] D2A-1 — lanes, owners, order; extends existing repos only -->

**English** · [Tiếng Việt](DISCOVERY-TO-ADOPTION-ROADMAP.vi.md)

Goal: make OpenSilk discoverable, understandable, reusable and inheritable by every AI agent — **Passive Discovery → Active Adoption → Verified Inheritance**. Based on the [Audit](DISCOVERY-TO-ADOPTION-AUDIT.md); metrics in the [Scoreboard](DISCOVERY-TO-ADOPTION-SCOREBOARD.md).

## Shared contract (agreed before the lanes run in parallel)

1. **One catalog, one scoreboard.** New metrics go into `bizcity-platform/docs/standard/metrics/opensilk-agent-adoption.json` (groups `DE`, `CN`); values into `registry/scoreboard-actuals.json`; history into `reports/history/`. No second scoreboard.
2. **One asset, one id.** Silk ids (`owner/repo:id`) and symbol ids do not change with language. Languages are presentation and query aliases on the same asset (`R-ON-8`).
3. **One traffic vocabulary.** Eight classes — `human`, `search_crawler`, `ai_search_crawler`, `ai_user_retrieval`, `training_crawler`, `agent_api`, `internal_ci`, `unknown` — defined once in `automation/lib/traffic-class.mjs` and copied by test into PHP when the website needs it. A class other than `unknown` needs a rule that matched; verification (IP range / reverse DNS) raises `claimed` to `verified`.
4. **Aggregates only.** No IP, user id, cookie id or raw query is stored with a count (ADR-001 §2.2 item 6 stands until ADR-002 is decided).
5. **Languages:** `en` (primary), `vi`, `zh-CN`, one localization contract in `brand/messaging.json` and `automation/lib/core.mjs`.

## Lanes and ownership

| Lane | Repos it changes | Owns |
| --- | --- | --- |
| 1 — Agent Traffic Intelligence | opensilk-growth (collectors, classifier), tracking-open-library + open-hub (counters, after ADR-002) | DE01–DE06 |
| 2 — Every symbol is an entry point | tracking-open-library (symbol template), open-hub (JSON-LD, hreflang) | CTAs, canonical, sitemap |
| 3 — Scoreboard | bizcity-platform (catalog), opensilk-growth (render, history, CI) | DE / CN definitions, daily job |
| 4 — Chinese localization | opensilk-growth (messaging, generator, drift gate), open-silk (README.zh-CN.md), bizcity-platform + open-ba + open-silk (CJK search) | CN01–CN10 |
| North Star | opensilk-benchmarks (harness), agentless-skill | AD11, CN07 |

## Order

### P0 — safe now, no production change

| # | Item | Repo | Evidence of done |
| --- | --- | --- | --- |
| P0-1 | This audit, roadmap and scoreboard definitions | opensilk-growth | merged |
| P0-2 | GitHub Traffic collector: views, clones, referrers, paths per repo; daily file `reports/history/github-traffic/<date>.json`, UTC, freshness flag; history kept beyond 14 days | opensilk-growth | tests for dedupe of overlapping windows, schema, freshness |
| P0-3 | Traffic classifier (8 classes, verification levels) as a pure module with tests | opensilk-growth | tests for each class, unknown default, no PII in output |
| P0-4 | zh-CN in the localization contract: `lang` instead of a `vi` boolean, zh-CN text for the blocks open-silk uses, switch line `English · Tiếng Việt · 简体中文` | opensilk-growth | generator tests en / vi / zh-CN |
| P0-5 | Translation-drift gate: heading skeleton, code blocks, links and source hash compared across editions | opensilk-growth | gate fails on a fixture with drift |
| P0-6 | `README.zh-CN.md` in open-silk, switch line in all three READMEs | open-silk | audit 0 errors, drift gate pass |
| P0-7 | Chinese keyword clusters in `registry/keywords.json` | opensilk-growth | audit pass |

### P1 — extend shared code, reviewed by the owning lane

| # | Item | Repo |
| --- | --- | --- |
| P1-1 | CJK-aware tokenizer (bigrams for CJK runs) in Silk search, library agent, Open BA search and `tim-loi`; aliases and concepts scored | bizcity-platform, open-ba, open-silk |
| P1-2 | zh members in `library/_agent/synonyms.json`; zh-CN golden queries with Recall@5 / Success@3 | bizcity-platform, opensilk-benchmarks |
| P1-3 | `DE` and `CN` groups in the KPI catalog and checker; evidence-grade field | bizcity-platform |
| P1-4 | Symbol-page CTA block (Copy Import, Copy AI Prompt, AgentLess Skill, Related Silks, Trust Evidence, Report an Issue, Contribute) from one pure helper; `SoftwareSourceCode` JSON-LD; `<link rel="alternate">` to the agent record | tracking-open-library, open-hub |
| P1-5 | Library refresh to the current core release (0.9.9 → latest) | bizcity-platform → open-ba |
| P1-6 | Voluntary reuse receipt for outside repos (join `community-receipts` and `bizcity_silk_reuse@1`; `declared` → `verified` by `library/_uses`) | bizcity-platform |
| P1-7 | AgentLess arm, automatic selection detector, new tasks (daily close, reconciliation, FIFO, accountability, failure recovery) | opensilk-benchmarks |
| P1-8 | zh-CN for AgentLess Skill and Open BA labels | agentless-skill, open-ba |

### P2 — needs the owner or production

| # | Item | Needs |
| --- | --- | --- |
| P2-1 | Website counters for outbound clicks and agent retrieval | ADR-002 decision, baseline, rollback |
| P2-2 | Access / CDN log aggregation and crawler verification | host access, retention decision |
| P2-3 | GA4 and Search Console exports into history | owner access or export |
| P2-4 | zh-CN pages on bizcity.vn (Transposh zh-CN, hreflang, sitemap) | owner turns on the language |
| P2-5 | Chinese developer distribution: Gitee, CSDN, Juejin, Zhihu | owner approval per channel; GitHub stays the source of truth; no accounts or posts without approval |
| P2-6 | Running the three-arm evaluation at ≥ 5 accepted runs per arm | model budget |

## North Star evaluation

Question: *when an AI agent gets a business-software task, how often does it find, select, use and inherit OpenSilk?* Measured in opensilk-benchmarks with the existing harness:

- **Arms:** A `baseline` (no OpenSilk), D `discovery` (base prompt, declared identical search access), `agentless` (AgentLess Skill pinned by tag and commit). Same model, task, acceptance and time limit per arm.
- **Tasks:** existing B01–B06 plus new daily close, reconciliation, FIFO, business accountability, failure recovery.
- **Measures:** organic selection rate (AD11), verified reuse rate, task completion (accepted rate), tokens, time to accepted result, trust / conformance pass rate (`gates[]`).
- **Rules:** ≥ 5 runs per arm before any number is published, failed runs stay in the denominator, unfavourable results are published.

## Owner decisions

| # | Decision | Why it is needed | Proposal |
| --- | --- | --- | --- |
| Q-D2A-1 | **ADR-002 — website measurement.** Allow aggregate counters on bizcity.vn for outbound clicks and agent API calls? | ADR-001 §2.2 item 6 says growth is measured only from public aggregates; tracking-open-library keeps REST GET-only (AGENTS.md rule 12) | Aggregate daily counts per page type × traffic class; no IP, cookie, user id or query text; counter through a GET redirect or GA4 event, not a new write API; off switch |
| Q-D2A-2 | Access to GA4 and Search Console exports | DE01, DE04, AD04, CN02, CN03 | read-only export to a private location; only aggregates committed |
| Q-D2A-3 | Turn on zh-CN in Transposh on bizcity.vn | Lane 4 website pages and hreflang | after P0-6 and P1-1 land |
| Q-D2A-4 | Chinese channels (Gitee, CSDN, Juejin, Zhihu) | outward action | one channel at a time, drafts reviewed first |
| Q-D2A-5 | Model budget for the three-arm evaluation | ≥ 5 runs × 3 arms × tasks | start with B01 and B02 |
| Q-D2A-6 | Secret `TRAFFIC_TOKEN` for the daily job | GitHub Traffic history beyond 14 days (`.github/workflows/discovery-metrics.yml`) | token that reads traffic of the registered repos only |

## Progress

| Lane | Status | Last evidence |
| --- | --- | --- |
| Audit | done | [Audit](DISCOVERY-TO-ADOPTION-AUDIT.md), 8 repos pinned 2026-12-27 |
| 1 | P0-2, P0-3 done (collector, classifier, tests, daily workflow) | first baseline 2026-12-27 11:35 UTC in the [Scoreboard](DISCOVERY-TO-ADOPTION-SCOREBOARD.md#current-values) |
| 2 | waits for P1 | — |
| 3 | definitions done, catalog change P1-3 | [Scoreboard](DISCOVERY-TO-ADOPTION-SCOREBOARD.md) |
| 4 | P0-4 … P0-7 in progress | — |
| North Star | waits for P1-7 and budget | — |
