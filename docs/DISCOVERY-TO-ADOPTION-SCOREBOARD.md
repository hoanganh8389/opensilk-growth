# Discovery to Adoption — scoreboard definitions

<!-- [2026-12-27 06:33 PM Johnny Chu - Chu Hoàng Anh] D2A-3 — DE and CN metrics defined on top of the existing catalog, no second scoreboard -->

**English** · [Tiếng Việt](DISCOVERY-TO-ADOPTION-SCOREBOARD.vi.md)

These metrics extend the existing catalog `bizcity-platform/docs/standard/metrics/opensilk-agent-adoption.json` (checker `tools/scoreboard-check.mjs`) and are rendered by `npm run scoreboard` here. There is **one** scoreboard. A DE metric that measures the same thing as an existing metric points to it (`same as`) instead of being counted twice. Audit: [DISCOVERY-TO-ADOPTION-AUDIT.md](DISCOVERY-TO-ADOPTION-AUDIT.md).

## Rules

- **UNKNOWN is never 0.** No value, no sample, no evidence ⇒ status `unknown`, and the cell shows "—".
- **Evidence grade** is a separate field from the status: `observed` (counted by a system), `self_reported` (declared by a person or a repo), `inferred` (derived from other data, with the method written down), `verified` (re-checked against source, diff or acceptance test), `unknown`.
- **A crawl is not an adoption. A clone is not a verified reuse. A citation is not an inheritance.** Each metric below says which step of the funnel it measures and must not be summed with another step.
- **Language of the query ≠ location of the user.** zh-CN metrics count Chinese-language queries, pages and documents; they never claim users in China.
- **Privacy:** aggregates only. No IP address, user id, cookie id or query text is stored with a count. The website metrics (DE01–DE04, CN03–CN05) wait for the owner decision on ADR-002 ([Roadmap](DISCOVERY-TO-ADOPTION-ROADMAP.md#owner-decisions)).
- Every row records: value, sample size, numerator / denominator where it is a rate, source, evidence link, `measured_at` (UTC), freshness, grade, trend (daily / weekly / monthly from the history files).

## Funnel

`Discovery (DE01–DE03, AD04, CN02–CN03) → Retrieval (DE03, AD06, AD07, CN05) → Selection (AD11, CN07) → Adoption (DE04–DE07) → Verified reuse (DE08, DE09, CN08) → Inheritance (DE11, DE12) → Evidence → next Silk`

## DE — Discovery, Adoption and Inheritance

| Id | Metric | Funnel step | Definition | Numerator / denominator | Source | Frequency | Grade when measured | Same as |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DE01 | Human sessions | discovery | GA4 sessions on bizcity.vn library and Open BA pages, after bot and internal filters | count | GA4 export (owner) | daily | observed | — |
| DE02 | Verified AI crawl | discovery | Requests from AI crawlers whose user agent **and** published IP range or reverse DNS match; unverified claims go to "unknown" | count by crawler | access / CDN log aggregate | daily | observed | — |
| DE03 | Agent retrieval | retrieval | Calls to `bizcity-library/v1/agent/*` and Neuralese routes, counted once per request, by route family and traffic class | count | API aggregate counter (ADR-002) | daily | observed | — |
| DE04 | GitHub outbound CTR | adoption | Clicks from a symbol / Silk page to github.com ÷ human page views of those pages; one click id per click | clicks / human page views | GA4 event or counter (ADR-002) | daily | observed | — |
| DE05 | AgentLess Skill adoption | adoption | Public signals only: stars, forks, unique cloners of `agentless-skill`, plus voluntary receipts; never install telemetry | count | GitHub Traffic API + receipts | daily | observed / self_reported | — |
| DE06 | GitHub unique clones | adoption | Unique cloners per repo, 14-day window persisted daily | count | GitHub Traffic API | daily | observed | — |
| DE07 | External projects | adoption | Independent public repositories that depend on an OpenSilk package | count | dependency audit + opt-in | weekly | observed / self_reported | **AP02** |
| DE08 | Verified function reuse | verified reuse | Reuse receipts with `asset_type: function` whose use edge is found in the consumer's code at the stated commit | count | reuse receipts × `library/_uses` | weekly | verified | **BR04** (function slice) |
| DE09 | Verified Silk reuse | verified reuse | Reuse receipts with `asset_type: silk` re-checked against the consumer's tests or diff | count | reuse receipts | weekly | verified | **BR04** (Silk slice), feeds **FW04** |
| DE10 | Verified AI citations | discovery | Answers of named AI engines to the frozen prompt set that cite an OpenSilk URL, recorded with prompt, engine, date | cited answers / prompts | `npm run visibility` + manual engine runs | monthly | observed | — |
| DE11 | Repeat agent adoption | inheritance | Projects that adopted OpenSilk again in a second task or repo | count | opt-in cohort | monthly | self_reported → verified | **AP01** |
| DE12 | Portable Work inheritance | inheritance | Intake receipts showing a Silk carried into a new project and passing its acceptance | count | `docs/silk/intake/*.json` + acceptance | monthly | verified | — |

**North Star stays AD11** (Organic agent selection rate, `unprimed discovery eval`). The three-arm evaluation in the [Roadmap](DISCOVERY-TO-ADOPTION-ROADMAP.md#north-star-evaluation) supplies its value; AD11 is not redefined here.

## CN — Chinese-language growth

| Id | Metric | Definition | Numerator / denominator | Source | Frequency |
| --- | --- | --- | --- | --- | --- |
| CN01 | Chinese documentation coverage | Repos in the registry with a `README.zh-CN.md` that passes the drift gate | repos with zh-CN / repos in scope | `npm run audit` | daily |
| CN02 | Chinese search impressions | Search Console impressions where the query is in Chinese | count | Search Console export | weekly |
| CN03 | Chinese organic traffic | Human sessions on `/zh-cn/` pages | count | GA4 (ADR-002) | daily |
| CN04 | Chinese GitHub outbound CTR | DE04 restricted to `/zh-cn/` pages | clicks / human page views | as DE04 | daily |
| CN05 | Chinese agent retrieval | DE03 where the query contains CJK characters | count | API aggregate | daily |
| CN06 | Chinese retrieval accuracy | Recall@5 / Success@3 on the frozen zh golden queries | hits / queries | golden query eval | per change |
| CN07 | Chinese organic agent selection | AD11 measured with Chinese task prompts | selected runs / runs | three-arm eval | per run batch |
| CN08 | Chinese verified reuse | DE08 + DE09 for receipts filed from zh-CN projects (declared language) | count | reuse receipts | weekly |
| CN09 | Chinese contributor growth | New contributors whose first PR or issue is in Chinese or touches a zh-CN file | count | GitHub API | monthly |
| CN10 | Translation freshness | zh-CN editions whose source hash matches the current English edition | fresh / total | drift gate | daily |

## Current values

<!-- [2026-12-27 06:35 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-2 — first baseline from the GitHub Traffic collector -->
Baseline from `node automation/github-traffic/run.mjs`, fetched 2026-12-27 11:35 UTC, 14-day window (history: `reports/history/github-traffic/<repo>.json`). Grade: observed.

| Repo | Views / uniques | Clones / unique cloners | Views from bizcity.vn (uniques) |
| --- | --- | --- | --- |
| open-silk | 178 / 65 | 4365 / 1134 | 3 (2) |
| open-ketoan | 2897 / 635 | 20773 / 2409 | 21 (9) |
| open-kiot | 39 / 26 | 559 / 222 | — |
| open-cake | 64 / 27 | 496 / 219 | — |
| open-ba | 2 / 2 | 244 / 123 | — |
| tracking-open-library | 7 / 5 | 555 / 250 | — |
| agentless-skill | 2 / 2 | 174 / 108 | — |

What the baseline says:

- **Clones are mostly machines.** Every registered repo has 100–250 unique cloners in 14 days, including repos with 1–2 views (open-ba, opensilk-pilot, vibe-to-production). DE06 is therefore reported against this floor, and a clone is never counted as adoption or reuse.
- **bizcity.vn sends almost nobody to GitHub:** 3 views (2 people) to open-silk and 21 (9) to open-ketoan in 14 days, against the owner's GA4 snapshot of 258 page views in 30 minutes on the library. This is the gap Lane 2 (CTAs) and DE04 address.
- **AI engines as referrers:** one view from chatgpt.com (open-ketoan). Facebook is the largest referrer of open-ketoan (≈ 380 unique visitors across its domains).

Every other DE and CN metric is **UNKNOWN** on 2026-12-27. The GA4 snapshot (258 views / 30 min, 108 titles) is a one-off observation, recorded as context, not as DE01.
