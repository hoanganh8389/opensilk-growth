# Retail leadership: the playbook

[Tiếng Việt](RETAIL-LEADERSHIP.vi.md)

<!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP — owner decision 2026-12-09, spec GROWTH-RETAIL-100K revision 2. Canonical values live in brand/messaging.json › retailLeadership; this page explains how to use them and does not restate them as new facts. -->

The owner's strategic decision of **2026-12-09** (revision 2): where Bizcity Open leads first, and how we prove it. The machine copy is [`brand/messaging.json › retailLeadership`](../brand/messaging.json); change it there and on this page (and the [Vietnamese edition](RETAIL-LEADERSHIP.vi.md)) in the same pull request, with the date, the reason and the owner's approval.

## 1. Two tiers, no conflict

| Tier | What it says |
| --- | --- |
| **Platform North Star** (unchanged, [POSITIONING](POSITIONING.md)) | Time and cost to turn a business intent into a correct, safe, verifiable and maintainable result. OpenSilk stays a multi-sector framework. |
| **Retail Leadership North Star** (new) | Bizcity Open aims to be Vietnam's first-choice open-source ecosystem for setting up, automating, optimizing, standardizing and systemizing retail, trading and e-commerce chains; scale target 100,000 valid orders per day, end to end. |
| **USP** | Dual Trust: OpenSilk gives Technical Trust; open-ketoan gives Business & Financial Trust within its verified scope. |
| **Narrative** | Correct books. Your own data. Real pain → system setup → a real operating flow → evidence → ownership. |

Do not narrow OpenSilk into a POS framework. Do not make a CRM, a skill or the general framework claim 100k throughput. Repositories outside retail keep growing; retail gets priority for investment, demos and case studies where it fits.

## 2. Three pillars (owner card, 2026-12-09)

| Pillar | Owner card | Status | Say this in public now | What unlocks the card wording |
| --- | --- | --- | --- | --- |
| 01 · Open source leadership | **Among the top in Vietnam** <!-- [2026-12-09 11:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-TOP --> <!-- [2026-12-09 11:40 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK --> within open-source retail and accounting: rank 2 of 7 in the surveyed set by total GitHub stars of eligible repositories, 2026-12-09 ([reports/retail-star-ranking](../reports/retail-star-ranking/README.md)) | `verified` (surveyed set) | `publicForm` of the pillar | Snapshot no older than 90 days (§5) |
| 02 · Business value | **100,000 orders/day**; first-choice open-source option for retail-chain systems; 0 VND license fee; 100% ownership of code and data (target) | `target` | "Aiming for 100,000 orders per day" + license scope | T2 or higher evidence (§4); license check per repo (§7) |
| 03 · Production experience | Used by chains in the **top three** of their sector | `owner_reported` | `publicForm` of the pillar | Reviewed case files with publication approval (§6) |

The card is the owner's intent. Its headlines may appear in public only next to their status, until the evidence in the last column exists.

**Positioning message** (EN copy of the owner's text, `retailLeadership.en.message`):

> Bizcity Open aims to become Vietnam's first-choice open-source option for businesses that want retail-chain management and accounting systems that are automated, optimized, standardized and systematized.
>
> Drawing on real implementation experience at sector-leading retail chains, Bizcity Open turns that knowledge and delivery capability into open-source platforms, so businesses own their technology, data and software, with a scale target of 100,000 orders per day.

Campaign line: **Open source. Zero license fees. Correct books. Your own data.** Red thread: [Correct books. Your own data.](RED-THREAD.md)

### The expert: Johnny Chu (Chu Hoàng Anh) <!-- [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C -->

**Retail Accounting System Setup Expert.** Johnny Chu (Chu Hoàng Anh) is a retail accounting system setup expert who masters the business first, then sets up the system so every sale, stock move and payment posts to correct books the business owns. Machine copy: `retailLeadership.expert`; entity `johnny-chu`.

- Setup method for retail chains: master data, chart of accounts, posting rules, period close
- Order-to-ledger: POS, e-commerce and OMS orders to stock, cost of goods, receivables and the general ledger
- Standardization and reconciliation across stores, channels and payment / COD
- Handover so the business owns its system, code and data (Bizcity Open)

Proof: Implementation experience at retail chains in Vietnam (owner-reported; case studies in preparation). The title is the owner's positioning; client names, sector ranks and figures appear only from reviewed, approved case files (§6).

## 3. Five claims, never mixed

| Claim | Kind | Proved by |
| --- | --- | --- |
| Among the top by GitHub stars in the retail/accounting sector | Scoped ranking (top group) | Sector star ranking snapshot (§5) |
| First-choice open-source option | Strategic positioning | Value and comparison criteria; never a market ranking |
| 0 VND license fee | License scope | License check per repo, dependency and edition (§7) |
| Top-three sector chains | Customer references | Case files (§6) |
| 100,000 orders per day | Throughput target | Evidence tier T2–T4 (§4) |

One piece of evidence never unlocks another claim: an end-to-end benchmark does not prove a GitHub rank, a star ranking does not prove a market position, a case does not prove 100k.

## 4. The 100,000 orders per day target: what counts

A **day** is a stated 24-hour window with a timezone. An **order** is a unique, valid business order ID, not an API request, an event or a retry. Count orders that completed the defined scope: business record, stock and cost where they apply, committed journal entries and reconciliation by the acceptance criteria. Report cancelled, returned, failed and quarantined orders separately; never drop failures to improve a rate.

The 100,000 target / 86,400 ≈ 1.16 orders per second on average. That says nothing about peak load, latency or correctness, so a published run states the hourly shape, lines per order, channels, stores, tenants, journal entries, retries, failures, returns, configuration, version, dataset, p50/p95/p99 latency and backlog. A one-minute test is never extrapolated to 24 hours.

| Tier | Meaning | Allowed sentence |
| --- | --- | --- |
| T0 Target | No confirmed measurement | Aiming for 100,000 orders per day. |
| T1 Component benchmark | One component only | Component X handled Y under workload Z; never "the system does 100k". |
| T2 End-to-end benchmark | Full flow, sourced and correct | The benchmark processed X orders in 24 h in the stated environment and scope. |
| T3 Pilot | Pilot data approved for publication | A pilot processed X over Y days in scope Z. |
| T4 Production verified | Production, reconciled, publication rights | The system processed X orders per day in a stated scope, period and configuration. |

Today: **T0**. Throughput evidence comes from opensilk-benchmarks and bizcity-platform (owners of the method); this repo keeps only approved references and summaries, never raw ledgers.

<!-- [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C --> **Evidence record** (proposal; bizcity-platform owns the contract, opensilk-benchmarks and the Trust Engine produce it): `evidenceId`, `sourceRepo`, `commit`, `runId`, `date`, `scope`, `dataset`, `environment`, `methodologyVersion`, `ordersAttempted`, `ordersAccepted`, `ordersCompleted`, `ordersFailed`, `ordersQuarantined`, `duplicates`, `reconciliationUnexplained`, `duration`, `latency`, `backlog`, `result`, `artifactUrl`, `reviewer`, `publicationApproval`. No personal data, secrets or unapproved client data. This repo keeps only the reference (`retailLeadership.targets.ordersPerDay.evidenceRef`, `evidenceTier`).

<!-- [2026-12-10 12:20 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-EVIDENCE --> **Reference format and check:** [registry/retail-evidence.json](../registry/retail-evidence.json) (shape: [schema/retail-evidence.schema.json](../schema/retail-evidence.schema.json); empty until a run exists, nothing estimated). `npm run retail:evidence:check` (in the finish command) rejects a record whose counts do not add up (an order is counted once), a T1 without its component, a T2+ without a reviewer, T3/T4 without publication approval, a "pass" with unexplained reconciliation differences, unknown fields and personal data. It keeps `targets.ordersPerDay` at `target` / T0 until `evidenceRef` names a passing T2+ record of at least 24 hours whose completed orders per 24 hours reach 100,000, with matching tiers.

## 5. GitHub sector star ranking (method to build)

- **Cohort:** Vietnamese accounts and organizations with open-source repositories that directly serve retail or accounting (POS, retail ERP, order-to-ledger, accounting), judged by what the repository does, not by its name. Vietnamese identity from public information only; uncovered cases are listed.
- **Same rules for everyone:** exclude purely technical repos, general task management, forks without independent work and unrelated repos, for us and for every other owner alike.
- **Metric:** sum of `stargazers_count` of the eligible repositories per owner at one snapshot (not unique stargazers).
- **Record:** owners, repos, include/exclude reason, stars, API source, UTC snapshot, query, methodology version, ties, missing data, sort; manual review; limits published. Planned home: `reports/retail-star-ranking/`.
- <!-- [2026-12-09 11:40 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK --> **Published result (2026-12-09):** hoanganh8389 ranks 2 of 7 owners in the surveyed set, 74 GitHub stars of open-source retail/accounting repositories (open-silk counted), [reports/retail-star-ranking](../reports/retail-star-ranking/README.md). The owner accepted the classifications without reviewing each competitor repository; every doubt was resolved against us (a competitor repo in doubt counts, an undecided repo of ours does not). Coverage is the surveyed set, not every Vietnamese account.
- **Allowed sentence:** "Among the top in Vietnam (rank [N] of [M]) by total GitHub stars of open-source retail/accounting repositories in the surveyed set, as of [date], [link to reports/retail-star-ranking]." The claim gate requires the snapshot link, "surveyed set" and a snapshot no older than 90 days on the same line. "Top group" means the top 3 of a reviewed snapshot (`topGroupSize`, owner-confirmed 2026-12-09). A framework counts when it is the declared foundation of its owner's retail or accounting product, for every owner alike (so open-silk counts for hoanganh8389). The owner replaced "#1" with "among the top" on 2026-12-09 (`retailLeadership.changes`).
- Stars never prove market rank, quality or revenue. No bought, forced or manipulated stars.
- <!-- [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C --> **Tooling:** cohort `registry/retail-star-cohort.json` (rules, owners, repos with include / exclude reasons; `eligible: "needs_review"` until a person decides); `npm run retail:ranking` reads every listed repo in one snapshot and prints it, `-- --discover` lists candidates the discovery queries find, `-- --write` publishes `reports/retail-star-ranking/` (owner approval first). While the cohort is not reviewed or any repo is `needs_review`, a snapshot is a DRAFT with no rank numbers. A reviewed snapshot with coverage `surveyed-set` shows ranks and must be quoted with "surveyed set". Refresh it (`-- --write`, then `snapshotDate` and `evidenceRef` in `githubSectorStarsRank`) before the 90 days run out. <!-- [2026-12-09 11:55 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK --> `npm run retail:ranking:check` (offline, in the finish command) fails when the rank in `githubSectorStarsRank` differs from its snapshot, the snapshot is a draft or older than `maxAgeDays`, or the rank leaves the top group; it warns 15 days before expiry.

## 6. Production cases: top-three sector chains (owner-reported)

One case file per deployment the owner confirms: case id, sector, client name or anonymous code, period, basis for "top three" (metric, market, period, source), publishable scale, modules and flows used, the role of Bizcity / Johnny Chu, version or predecessor solution, before/after results if any, evidence ref, publication rights. Status: `owner_reported` → `evidence_reviewed` → `publication_approved`. A team's past deployment is not a deployment of today's repositories. Without a file: no client name, sector, rank or figure.

<!-- [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C --> Catalog: `registry/retail-cases.json` (public). `checkCases` keeps client names, figures and sector ranks out until `publication_approved`, and asks for the top-three basis and evidence once a case is reviewed.

## 7. "0 VND" means license fees only

Check the license of each repository, dependency and edition before saying "zero license fees". Always say that hosting, operations, integration, consulting and deployment may cost money. Never promise that every business process is 100% automated without a verified scope.

<!-- [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C --> `npm run retail:license` reads the license of every registered repository (`-- --write` → [reports/license-scope.md](../reports/license-scope.md)). 2026-12-09: 15 of 15 under open-source licenses (MIT, GPL-2.0-or-later; open-cake and open-kiot read by hand because GitHub does not detect their LICENSE header). Dependencies and editions are not checked yet, so the status stays `license_scope_required`.

## 8. Where the message goes

| Surface | Use |
| --- | --- |
| open-ketoan, open-kiot, accounting kit, bizcity.vn retail pages, owner profile | Retail leadership, with statuses |
| open-silk, opensilk-skills, general skills | Platform North Star; at most a link here |
| CRM, other sectors | Their own role; no 100k line |

Entities (`registry/entities.json`, PR B): `johnny-chu` (Johnny Chu (Chu Hoàng Anh), retail accounting system setup expert) and `bizcity-open`. No invented repos, no client data in public sitemaps.

## 9. Plan after this page

| Step | Content | State |
| --- | --- | --- |
| PR A — memory | `retailLeadership`, this page, POSITIONING / STRATEGY / RED-THREAD links, AGENTS rule, tests | Merged #38 |
| PR B — entities, SEO / GEO | Entities `bizcity-open`, `johnny-chu`; five retail keyword clusters targeted by role; retail GEO suite v1 (`registry/geo-prompts.json › suites.retail`, own batches, core 50 untouched); retail topics for open-ketoan, open-kiot, accounting kit; profile template; skills | Merged #39 |
| PR C — evidence and claim gate | Claim types in `claimsPolicy.retail`, checked line by line (`automation/lib/retail-claims.mjs`) with fixtures AT04–AT18; star-ranking cohort and tool; case catalog; license report; [Retail Leadership Scoreboard](../reports/retail-scoreboard.md) RL01–RL13 (unknown ≠ 0); expert positioning (`retailLeadership.expert`) | Merged #40 |
| PR D — content and rollout | [Content plan, 12 weeks](../content/retail/CONTENT-PLAN.md), [case study template](../content/retail/CASE-STUDY-TEMPLATE.md), [pilot checklist](../content/retail/PILOT-CHECKLIST.md), [retail page and expert profile](../content/retail/LANDING-AND-PROFILE.md) (drafts; publishing needs owner approval); retail keywords in the open-ketoan, open-kiot and accounting-kit READMEs (their own PRs) | Merged #41; README: open-kiot #20, opensilk-accounting-kit #16, open-ketoan #1193 <!-- [2026-12-10 12:55 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> |

## 10. Rules for agents

<!-- [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C --> **Scoreboard:** [reports/retail-scoreboard.md](../reports/retail-scoreboard.md) from `registry/retail-scoreboard.json` (`npm run retail:scoreboard`), separate from the adoption scoreboard; no actual without scope, date and evidence.

Before any positioning, brand, SEO / GEO, profile, campaign, content, keyword, repository onboarding or benchmark-publishing task, read `retailLeadership` and this page ([AGENTS.md](../AGENTS.md)). If the source is unavailable, make no new claim; unrelated technical work goes on.
