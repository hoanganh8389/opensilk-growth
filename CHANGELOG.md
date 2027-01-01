# Changelog

## 2027-01-01 — bizcity-learning registered

<!-- [2027-01-01 10:50 PM Johnny Chu - Chu Hoàng Anh] BIZCITY-LEARNING -->
- New public repo `bizcity-learning`: training for business owners, all lessons still drafts. Business-owner surface, so no campaign, scoreboard or footer block.
- Topics are not synced: the shared base topics say "open-source", and the repo has no open licence yet.
- New registry flag `ecosystemTable: false`: the repo stays out of the ecosystem table, so the other READMEs do not change.

## 2027-01-01 — open-backend README on the open-kiot frame

<!-- [2027-01-01 11:55 AM Johnny Chu - Chu Hoàng Anh] README-DEV-FRAMEWORK -->
- Registry `open-silk`: no `pitch`, `capabilities`, `faq` or `scoreboard` block in the README; `campaign`, `footer` and `contact` stay. The moved text lives in `docs/OVERVIEW.md` of that repo.
- GitHub description of open-backend names TypeScript + PostgreSQL (owner approved 2027-01-01).
- `docs/README-STANDARD` and `docs/GEO` (EN + VI) describe the new frame, including the TypeScript / Node.js / PostgreSQL line.

## 2026-12-31 — BizCity ecosystem North Star (BIZCITY-NORTH-STAR-2026-12-31 v1.0.0)

<!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — owner direction 2026-12-31 -->
- `brand/messaging.json › ecosystemStrategy`: vision (owner's sentence), mission, six values, objectives, audience policy, VTOC metric definition and EN / zh-CN text (owner approved 2026-12-31; zh-CN without native review; VTOC not measured). Open Backend `vision` / `mission` / `northStar` unchanged.
- `docs/POSITIONING`, `BRAND`, `STRATEGY` (EN + VI) and `AGENTS.md` point to it; "Agent Less leads" is now scoped to developer and agent surfaces.
- `docs/north-star/`: decision record, audit register, propagation matrix, S01–S07 baseline and backlog. `test/ecosystem-strategy.test.mjs` guards drift.

## 2026-12-30 — User Journey Scoreboard for bizcity.vn

<!-- [2026-12-30 09:30 PM Johnny Chu - Chu Hoàng Anh] UJS-1 — owner brief 2026-12-30 -->
- `registry/user-journey.json`: 20 criteria, 6 role views, 3 product scorecards, 8 gates, 10 user tests, 10 KPIs, 17 work items with prompts and the master prompt.
- `npm run journey` checks it and writes `reports/user-journey.json`, `.md` and `.vi.md`; `npm run journey:measure` measures the live site read-only.
- First measurement 2026-12-30: 44 / 100 (estimate in the brief: 51). No user test yet. Four gates fail, two are not run.

## 2026-12-29 — Open Backend first: build together, one module per agent

<!-- [2026-12-29 10:21 PM Johnny Chu - Chu Hoàng Anh] OBF-1 — owner 2026-12-29: Open Backend first on bizcity.vn -->
- `brand/messaging.json › collaboration` (EN / VI): hero, module-per-agent model, learning loop and tagline for bizcity.vn. "Hundreds of agents" is recorded as a vision, not a measured count. The README hero and the campaign do not change.
- Current descriptions still saying OpenSilk now say Open Backend: 9 entities, RED-THREAD, POSITIONING, STRATEGY, DISTRIBUTION, AGENTS (EN + VI). Ids, aliases, repo keys, markers and stamped history unchanged.
- Silk inventory measured again on 2026-12-29: 111 Silks in 5 source repos, 13 library cards, 0 independently verified, 2 declared reuses.
- open-kiot label follows its README (checkout, returns, stock and cash screens exist; still in development). New keyword cluster `multi-agent-development`.

## 2026-12-27 — Cutover: hoanganh8389/open-silk is now open-backend

<!-- [2026-12-27 11:19 PM Johnny Chu - Chu Hoàng Anh] OBM-3 -->
- GitHub rename done (same repository id `R_kgDOV-V5kg`, 56 tags, 54 releases, stars and forks unchanged; old URLs redirect). Results and gates in `docs/OPEN-BACKEND-MIGRATION.md` §9.
- Registry: `github: open-backend`, new About description and topics for the repo; generated links follow. Entities and GEO detection know Open Backend / open-backend; messaging framework and Trust Scoreboard links use the new name.
- Checks accept both names: business-spec template link, GEO star target, skill brand, retail claims. Tests follow the new state and keep the rollback state.
- 45 registered READMEs regenerated on fresh clones: no score drops.

## 2026-12-27 — Generators and registry say Open Backend

<!-- [2026-12-27 10:42 PM Johnny Chu - Chu Hoàng Anh] OBM-1 -->
- Hand-written display strings in the generators (ecosystem title, scoreboard, capabilities header, pitch link, value line, GEO workflow text, sitemap / llms.txt) and 13 registry descriptions now say Open Backend. Identifiers (`starOpenSilk` key, regexes that detect the old name) unchanged.
- 45 registered READMEs regenerated on fresh clones: no audit score change.

## 2026-12-27 — Brand source: OpenSilk → Open Backend (Phase 1)

<!-- [2026-12-27 10:37 PM Johnny Chu - Chu Hoàng Anh] OBM-1 — owner 2026-12-27 -->
- `brand/messaging.json`: brand Open Backend (formerly OpenSilk); category, market position, solution, experience lead, FAQ (What is / Supabase) rewritten from the owner master copy in EN / VI / 简体中文; new `promise` and `signatureInnovation` (Silk). 62 display strings renamed; identifiers (skill and kit names, env keys, schema, repo keys, `opensilk:*` markers), URLs and stamped history unchanged.
- docs/POSITIONING, BRAND (+ .vi), README, ECOSYSTEM.md, llms.txt regenerated or updated; tests follow the new category.
- Regenerated blocks of the 45 registered READMEs keep every audit score (dry run on fresh clones). Repo PRs follow.

## 2026-12-27 — Registry aliases for the Open Backend rename (G6)

<!-- [2026-12-27 10:31 PM Johnny Chu - Chu Hoàng Anh] OBM-G6 -->
- `registry/repositories.json`: the open-silk entry keeps its canonical key and gains `github` (the repository name on GitHub, still `open-silk`) and `aliases: ["open-backend"]`.
- `automation/lib/core.mjs`: `findRepo` resolves aliases; `canonicalName` / `githubName`; every generated link uses the GitHub name. audit-readme, readme-blocks, sync-metadata, github-traffic, discover-repositories, geo-init and silk-inventory accept the alias; traffic history stays keyed by the canonical name.
- At the rename only `github` changes. Generated blocks of the 45 registered READMEs are byte-identical today. Tests: `test/registry-alias.test.mjs` (3).

## 2026-12-27 — OpenSilk → Open Backend: Phase 0 plan

<!-- [2026-12-27 10:26 PM Johnny Chu - Chu Hoàng Anh] OBM-0 — owner 2026-12-27 -->
- `docs/OPEN-BACKEND-MIGRATION.md` (+ `.vi.md`): brand dictionary (EN / VI / 简体中文), baseline of hoanganh8389/open-silk, redirect evidence from the earlier open-core rename, what changes and what stays (stable IDs, pins, markers), impact manifest for 47 repositories, go / no-go gates and the cutover runbook. No repository is renamed and no brand text changes yet.

## 2026-12-27 — License-fee check no longer reads "2.0 đang" as "0 đ"

<!-- [2026-12-27 08:52 PM Johnny Chu - Chu Hoàng Anh] CLAIMS-FREE-U -->
- `automation/lib/retail-claims.mjs`: the "0 đ / 0 đồng / 0 VND" pattern now uses Unicode lookarounds. JavaScript `\b` treats đ as a non-word character, so a version number before a Vietnamese word ("Open-Kiot 2.0 đang …") was flagged as a price claim (seen on open-kiot #169). 0đ, 0 đồng and 0 VND are still caught.
- Tests: four cases in `test/retail-claims.test.mjs` (the version case fails on the old pattern).

## 2026-12-27 — Simplified Chinese (zh-CN) edition and translation-drift gate

<!-- [2026-12-27 06:47 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-4/P0-5/P0-7 — owner 2026-12-27, Lane 4 China growth -->
- One localization contract for en / vi / zh-CN in `automation/lib/core.mjs`: renderers take a language key (the old `true` = vi boolean still works). The en and vi output is byte-identical (621 block outputs compared before and after).
- `brand/messaging.json`: `zh-CN` text next to every `vi` used by the open-silk blocks (Silks, Three Less, pitch, Open Neuralese, market position, FAQ, Dual Trust, capabilities, footer, support, contact) plus a top-level `zh-CN` override (oneLiner, vision, mission, northStar, category, corePoint, closing). Less Rebuilding / Rewriting / Rediscovery stay in English. The Chinese FAQ says plainly that Open-Kế Toán is not a claim of compliance with Chinese accounting or tax standards. A missing zh-CN text falls back to English and is reported by the audit (`i18n-messaging`).
- `automation/lib/i18n-drift.mjs` (new) + audit: a zh-CN edition must carry `<!-- opensilk:i18n source=<hash> -->` (hash of the English edition outside generated blocks). A stale marker is a warning; a current edition must keep the same headings per level, code blocks and external links (error). Every edition should link the others (`English · Tiếng Việt · 简体中文`). vi editions without a marker are not checked.
- `registry/repositories.json`: open-silk declares `README.md` en, `README.vi.md` vi, `README.zh-CN.md` zh-CN. `registry/keywords.json`: Chinese phrases (`zh-CN.primary`, `supporting`) on eight clusters, checked in the zh-CN edition (`keyword-zh`).
- `claimsPolicy`: Chinese qualifiers (目标, 尚未测量, 不是保证) and Chinese forms of the forbidden claims (快 10 倍, 节省 90%, 保证会计正确, …). The experience-layer cluster uses 真实世界的业务经验, the Chinese form of its English primary.
- Tests: `test/i18n-zh-cn.test.mjs` (14).

## 2026-12-27 — Discovery to Adoption: audit, roadmap, scoreboard, GitHub Traffic history

<!-- [2026-12-27 06:37 PM Johnny Chu - Chu Hoàng Anh] D2A — owner 2026-12-27 "làm luôn" -->
- `docs/DISCOVERY-TO-ADOPTION-{AUDIT,ROADMAP,SCOREBOARD}.md` (+ `.vi.md`): current state of 8 repos pinned by commit (CURRENT / GAP / REUSE / EXTEND / NEW), lanes and owners, DE01–DE12 and CN01–CN10 defined on top of the existing KPI catalog (`same as` AP01, AP02, BR04 where they overlap; AD11 stays the North Star), owner decisions Q-D2A-1…6.
- `automation/github-traffic/run.mjs` + `automation/lib/github-traffic.mjs`: GitHub Traffic per registered repo, history kept beyond the 14-day window in `reports/history/github-traffic/<repo>.json` (`opensilk_github_traffic@1`, UTC, newest fetch wins per day, today stays partial, uniques never summed, `--check` reports stale or UNKNOWN freshness). First baseline 2026-12-27 11:35 UTC for 23 repos.
- `automation/lib/traffic-class.mjs`: one traffic vocabulary (human, search_crawler, ai_search_crawler, ai_user_retrieval, training_crawler, agent_api, internal_ci, unknown); a crawler name is a claim until IP range / reverse DNS verification, a failed check is `unknown` (spoofed); the result never carries the user agent, IP or path.
- `.github/workflows/discovery-metrics.yml`: daily 01:15 UTC; needs secret `TRAFFIC_TOKEN`, prints SKIP and writes nothing without it.
- Tests: `test/discovery-adoption.test.mjs` (8).

## 2026-12-22 — "10 minutes" and "90% done" are declarations

<!-- [2026-12-22 02:22 PM Johnny Chu - Chu Hoàng Anh] KSN — owner 2026-12-22 -->
- Owner: "10 minutes" and "90% done" are statements, not targets. Removed "(target)" / "(targets)" / "(mục tiêu)" after them in `registry/repositories.json` (opensilk-agent-kit, clone-everything, excel-to-anything, screenshot-to-anything, awesome-kill-saas), `registry/entities.json` (clone-everything), `brand/messaging.json` (vibe-anything entries, red-thread pillar), RED-THREAD and README-STANDARD (en + vi).
- `claimsPolicy.approvedSlogans` adds "Start with 90% done", "Bắt đầu với 90% đã hoàn tất", "90% đã hoàn tất", "10 minutes" / "10 Minutes" / "10 phút". Other figures (100,000 orders/day, benchmark tables, token savings) still need a target label or evidence.

## 2026-12-22 — Open Library becomes Open BA

<!-- [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — owner 2026-12-22 -->
- `brand/messaging.json › openLibrary`: display name **Open BA** (Open Business Analysis), `formerName` Open Library, new tagline "Open-source business analysis library" / "Thư viện BA mã nguồn mở", `repo` hoanganh8389/open-ba. Key `openLibrary` kept for the generators; URL bizcity.vn/open-library/ kept until a new route is live. Three Less: the Less Rewriting layer is named Open BA; Less Rediscovery stays "Silk Thread". Benchmark arm names ("+ Open Library") unchanged, they are opensilk-benchmarks identifiers.
- `registry/entities.json`: entity id `open-library` stays (stable id); name Open BA, aliases Open Library, Open Business Analysis, Bizcity Open Library, OpenSilk Open Library.
- `registry/repositories.json`: new repo `open-ba` (core, repo_id 1506691737, public, MIT, README.md vi + README.en.md, no campaign block, value block); tracking-open-library described as the Open BA website.
- `registry/keywords.json`: cluster `business-analysis-library` (primary "open-source business analysis library").
- Positioning docs (BRAND, POSITIONING, GEO, en + vi) use the new display name. Aim "thousands of business cases" is a target; numbers come only from the open-ba scoreboard.

## 2026-12-15 — KILL SAAS NOW: call to action goes to awesome-kill-saas

<!-- [2026-12-15 08:04 PM Johnny Chu - Chu Hoàng Anh] KSN -->
- `campaign.published = true`: hoanganh8389/awesome-kill-saas is public, so the campaign block, the footer heading and the banner link point to it instead of open-silk.

## 2026-12-15 — KILL SAAS NOW: Vietnamese sentence

<!-- [2026-12-15 07:58 PM Johnny Chu - Chu Hoàng Anh] KSN — owner -->
- Vietnamese message is the owner sentence "Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn" (hero lines "Bỏ SaaS chỉ trong 10 phút," / "90% đã xong," / "nếu bạn muốn."); "BỎ SAAS NGAY" dropped. Banner .vi.svg, approved slogans, POSITIONING.vi, rollout doc and tests updated.

## 2026-12-15 — KILL SAAS NOW hero: "10 minutes. 90% done."

<!-- [2026-12-15 07:47 PM Johnny Chu - Chu Hoàng Anh] KSN — owner second image -->
- The cross-cutting message is exactly "KILL SAAS NOW. / 10 minutes. 90% done. / If you want." (VI "BỎ SAAS NGAY. / 10 phút. 90% đã xong. / Nếu bạn muốn."): "already" dropped, no tagline line, rounded red banner. Approved slogans, banners, POSITIONING, rollout doc and tests updated.

## 2026-12-15 — KILL SAAS NOW: the single campaign

<!-- [2026-12-15 07:35 PM Johnny Chu - Chu Hoàng Anh] KSN — owner decision 2026-12-15 (image) -->
- `brand/messaging.json › campaign`: one canonical campaign record. Hero "KILL SAAS NOW. / 10 minutes. 90% already done. / If you want.", tagline "Built for ownership. Powered by reuse. Verified by evidence.", the four ownership promises with links (Open Cake; Open-Kiot & Open POS; Open-Kế toán; OpenSilk), one hook per repo, colours, aliases, Vietnamese mirror.
- New generated block `campaign`, first in every profile (kit, hub, core, skill, business), placed under the H1 / language switch, above `value`. Banners `brand/kill-saas-now.svg` and `.vi.svg`.
- The shared `footer` is now the KILL SAAS NOW call to action. It replaces the Clone Everything footer; Clone Everything and the Anything tools stay linked as tools of the campaign. `campaigns.vibe-anything` is retired as a campaign (kept as an alias).
- `claimsPolicy.approvedSlogans`: the exact hero slogans carry no target footnote (owner); every other 90% figure still needs it, and the forbidden list is unchanged.
- The call to action points to open-silk until `awesome-kill-saas` is published (`campaign.published`).
- `docs/POSITIONING.md` / `.vi.md`: campaign section above the product positioning. `llms.txt`: campaign line and a KILL SAAS NOW section replacing the Clone Everything section.
- Tests: `test/campaign.test.mjs` (6); four existing tests updated. `npm test` 96/96.

## 2026-12-15 — open-silk description carries the category line

<!-- [2026-12-15 06:43 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner 2026-12-15: the category line is the key point -->
- `registry/repositories.json`: the open-silk GitHub description now uses the category line word for word (drops the "(draft)" inserted inside it; the draft status belongs to Open Neuralese and stays in the README and value block).

## Unreleased — Open Neuralese positioning (2026-12-15) <!-- [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS -->

- Owner direction 2026-12-15: category **The open-source Neuralese framework for AI-built, accounting-connected business software**; the introduction says what exists and calls Open Neuralese a draft. Market focus, Agent Less and the three Less unchanged; Open Neuralese enters the hierarchy after the three Less.
- `brand/messaging.json`: new `openNeuralese` (definition, what it is not, seven asset types and capabilities with status checked against bizcity-platform `a582b8a`, relationships) and `openLibrary` (AI Knowledge & Capability Library); FAQ "What is Open Neuralese?"; forbidden phrases for latent communication, an international Neuralese standard and Neuralese savings; the old introduction and ambition are superseded (warn).
- Generated `pitch` block: an Open Neuralese section after the three Less. `llms.txt` / `ECOSYSTEM.md`: an Open Neuralese section.
- Entities `open-neuralese`, `open-library`; keyword cluster `open-neuralese`; open-silk and tracking-open-library descriptions and topics (`npm run sync` dry run only).
- POSITIONING, BRAND, GEO, DISTRIBUTION (social content), STRATEGY, RED-THREAD, profile: aligned in both languages.
- Fix: the Silk inventory crashed on derived index files in `library/_silk` (`_people-*`, `_neuralese-*`); recount 2026-12-15: 13 Silks, 11 cards.

## Unreleased — AgentLess v0.1.1 (2026-12-15) <!-- [2026-12-15 04:17 PM Johnny Chu - Chu Hoàng Anh] MAT-14 ON-06 -->

- `agentLess.quickstart` points to AgentLess `v0.1.1` (adds reading business rules written as Silk Threads); `llms.txt` regenerated. README pitch blocks in open-silk and the open-hub copy still show `v0.1.0` until they are regenerated.

## Unreleased — Business specification from any repo link (2026-12-14) <!-- [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE -->

- Registry field `businessSpec` (open-silk, open-ketoan, open-cake, open-kiot); the audit fails when the entry page is missing, is not linked from a README, or does not point at the template in open-silk.
- `registry/skills.json`: the Vietnamese template has its home in open-silk and a checked mirror in open-ketoan.

## Unreleased — Accounting-connected positioning v2 (2026-12-14) <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->

- Market position: accounting-connected business software; message hierarchy and fit tiers A–D in `messaging.json › marketPosition`, POSITIONING, STRATEGY, RED-THREAD (EN/VI).
- Category and headlines of 2026-12-07 superseded; "Start with 90% done" is a supporting design target. "10 minutes" now reads as a target in generated text.
- README blocks, llms.txt, ECOSYSTEM, FAQ, entities, keywords (north-star cluster `accounting-connected`), repository descriptions, skills, README / GEO standards updated.
- New: BRAND guideline (EN/VI) with banner SVGs, content pack (drafts) and `content/registry.json`.
- Drift gate: `test/positioning.test.mjs`; audit warns on superseded headlines and rejects comparison and correctness guarantees.

## Unreleased — Agent Less and the three Less (2026-12-14) <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->

- Messaging: "Why pay AI to solve the same problem twice?" + Agent Less. Build More. + Less Rebuilding · Less Rewriting · Less Rediscovery.
- Generated blocks: new `value` notice with the repo's own Less; open-silk hero; Dual Trust and faster verification before the capability list; ecosystem table shows the Less each repo serves.
- Business Silk counts generated from source (`registry/silk-inventory.json`); the audit rejects a Silk count target stated as fact.
- Keyword clusters, two entities, growth skills, POSITIONING, README / GEO standards and the distribution plan updated.

## Unreleased <!-- [2026-12-06 11:01 PM Johnny Chu - Chu Hoàng Anh] GEO-1 -->

- 2026-12-12 <!-- [2026-12-12 10:15 PM Johnny Chu - Chu Hoàng Anh] AGENTLESS --> Registered **agentless-skill** (repository, skill, entity, keyword cluster `anti-overengineering`) under a new profile `skill`: a standalone Agent Skill that is not built on OpenSilk. It carries the contact block only, because the generated footer says "Powered by OpenSilk", which is not true for it.

- 2026-12-10 <!-- [2026-12-10 12:40 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-SYNC --> Owner approved `npm run sync -- --apply`: GitHub topics `retail-accounting` and `order-to-ledger` added to opensilk-accounting-kit and open-ketoan, `order-to-ledger` to open-kiot (additions only; a new dry run plans nothing).

- 2026-12-10 <!-- [2026-12-10 12:20 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-EVIDENCE --> Throughput evidence references: `registry/retail-evidence.json` (empty), `schema/retail-evidence.schema.json`, `automation/lib/retail-evidence.mjs` and `npm run retail:evidence:check` (added to the AGENTS finish command). The 100,000 orders/day target stays `target` / T0 until a passing, reviewed, end-to-end (T2+) record of at least 24 hours reaches it; component results, short windows, failed runs, mismatched tiers and personal data are rejected. Playbook §4 (EN/VI).

- 2026-12-09 <!-- [2026-12-09 11:55 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK --> `npm run retail:ranking:check`: offline check that the published star rank (`githubSectorStarsRank`: owner, rank, stars, ranked owners, date) matches its snapshot, the snapshot is not a draft, is within `maxAgeDays` (warning 15 days before) and still inside the top group. Added to the AGENTS finish command.

- 2026-12-09 <!-- [2026-12-09 11:40 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK --> GitHub sector star rank **published for the surveyed set**: hoanganh8389 is rank 2 of 7 owners by total GitHub stars of open-source retail/accounting repositories (74, open-silk counted), snapshot 2026-12-09 in `reports/retail-star-ranking/`. The owner accepted the classifications without reviewing each competitor repository; doubts were resolved against us (a competitor repo in doubt counts, an undecided repo of ours does not). `githubSectorStarsRank` and pillar 01 become `verified` with `coverage: surveyed-set`; RL10 is `met`. The claim gate now also requires "surveyed set" / "tập khảo sát" on a rank line while coverage is not complete. Playbook, POSITIONING, AGENTS, content drafts and tests follow.

- 2026-12-10 <!-- [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D --> Retail leadership, PR D of 4 (content and rollout). `content/retail/` (EN + VI, drafts; publishing needs owner approval): CONTENT-PLAN (audiences, six pillars and the proof each needs, a 12-week calendar with keyword cluster, channel and "ready when" per piece), CASE-STUDY-TEMPLATE (catalog fields by status, story, pre-publication checks), PILOT-CHECKLIST (scope, master data, posting rules, order-to-ledger, stock and cost, payments and COD, close, RL02–RL05 evidence, handover), LANDING-AND-PROFILE (bizcity.vn retail page copy with pillar statuses; headline, short and long bio, stage intro for Johnny Chu (Chu Hoàng Anh), retail accounting system setup expert). `test/retail-content.test.mjs` runs the claim gate on every file and checks the language pairs.

- 2026-12-10 <!-- [2026-12-10 12:10 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-TOP --> Owner decisions: "top đầu" = **top 3** of a reviewed snapshot (`topGroupSize` confirmed); **open-silk counts** as an eligible repository under a new cohort rule `rules.foundation` (a framework counts when it is the declared foundation of its owner's own retail or accounting product, for every owner alike). Draft snapshot 2026-12-09: hoanganh8389 74 eligible stars; no candidate found by discovery exceeds that except an unrelated repo; competitor repos still await review, so the rank stays owner-reported.

- 2026-12-09 <!-- [2026-12-09 11:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-TOP --> Owner decision: pillar 01 says **"Top đầu Việt Nam" / "Among the top in Vietnam"** instead of "Top 1 Việt Nam" / "#1 in Vietnam" (`retailLeadership` version 3, `changes`), after the first draft star snapshot did not support #1 under the strict rules. `githubSectorStarsRank` becomes `tier: top-group`, `topGroupSize: 3` (proposed, owner to confirm). Playbook, POSITIONING and RL10 follow. The claim gate treats "top đầu / hàng đầu / nhóm dẫn đầu / among the top / top-tier" like a rank: scope, owner-reported until verified, never a market rank. (Published the same day in the surveyed set: reports/retail-star-ranking.)

- 2026-12-09 <!-- [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C --> Retail leadership, PR C of 4 (evidence and claim gate). **Claim gate:** `claimsPolicy.retail` lists six claim types (throughput, GitHub sector star rank, first choice, market rank, license fee, top-three cases); `automation/lib/retail-claims.mjs`, called from `checkClaims`, checks them line by line (headings and table rows included; fenced code, HTML comments and "never say / never conflate" lines skipped). Errors: `claims-throughput`, `claims-scope`, `claims-star-rank`, `claims-stale`, `claims-first-choice`, `claims-market-rank`, `claims-case`, `claims-license-scope`. Tuned on every local registered repo: 0 false positives (an amount like "thành 0 đồng" and a disclaimer like "không đồng nghĩa miễn phí hạ tầng" pass). Docs reworded where the gate was right (first-choice row, §4 and §6 headings, the 100k arithmetic). **Star ranking:** `registry/retail-star-cohort.json` (method 0.1.0, rules, proposed classifications awaiting review) and `npm run retail:ranking` (snapshot, `--discover`, `--write` only with approval); drafts show no rank numbers; no snapshot published. **Cases:** `registry/retail-cases.json` + `checkCases` (nothing identifying before publication_approved). **License:** `npm run retail:license` → `reports/license-scope.md`: 15 / 15 registered repositories under MIT or GPL-2.0-or-later (open-cake, open-kiot read by hand: `registry › license`); dependencies and editions pending. **Scoreboard:** `registry/retail-scoreboard.json` → `reports/retail-scoreboard(.vi).md`, RL01–RL13, own namespace, adoption metrics untouched; `npm run retail:scoreboard:check` added to AGENTS "Before you finish". **Expert:** `retailLeadership.expert` — Johnny Chu (Chu Hoàng Anh), Retail Accounting System Setup Expert / Chuyên gia setup hệ thống kế toán bán lẻ (owner 2026-12-09); entity `johnny-chu` gains `title`; profile heading and RETAIL-LEADERSHIP §2 carry it. Evidence record fields proposed to bizcity-platform. Tests `test/retail-claims.test.mjs` (AT04–AT18).

- 2026-12-09 <!-- [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B --> Retail leadership, PR B of 4 (entities, SEO / GEO, distribution). **Entities:** new `bizcity-open` (ecosystem; alias "Bizcity Open" moved off `bizcity`, whose description now also says consulting, setup and integration) and `johnny-chu` (person, retail accounting system setup expert). **Keywords:** five retail clusters (keyword hypotheses, no volume data): `retail-accounting-setup`, `retail-accounting-automation`, `order-to-ledger`, `high-volume-retail`, `open-retail-accounting-vn`, targeted by role (open-ketoan, open-kiot, accounting kit; growth only for setup and high-volume); never the framework, CRM or general skills. **Topics (registry only, not applied):** `retail-accounting`, `order-to-ledger` for open-ketoan, accounting kit; `order-to-ledger` for open-kiot. **GEO suite:** the core 50 prompts are unchanged; new `suites.retail` v1 (since 2026-12-09: 6 EN + 6 VI non-brand, 3 + 3 brand), checked by `checkPrompts` (version, since, no project names in non-brand) and written to `reports/niubigeo/retail-*.txt`, its own baseline. Mention detection adds "Bizcity Open", "Johnny Chu", "Chu Hoàng Anh": mention counts on the core suite may rise from this date, note it when comparing with earlier months. Profile template gains a retail setup paragraph with statuses; README index links RETAIL-LEADERSHIP; skills technical-content-writer, github-repo-seo, ai-search-optimization, community-seeding, benchmark-publishing carry the retail rules (opensilk-geo left alone: it is mirrored in opensilk-skills).

- 2026-12-09 <!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> Strategic memory for retail leadership (owner decision 2026-12-09, spec GROWTH-RETAIL-100K revision 2, PR A of 4). `brand/messaging.json › retailLeadership` (EN + VI): positioning, the owner's three-pillar card and positioning message, each pillar with its status (`owner_reported` / `target`) and the wording allowed in public now; targets (first choice = strategic positioning, 100,000 orders/day = target), differentiators (GitHub sector star rank, license-fee scope, production experience) without evidence refs yet; proof tiers T0–T4. `docs/RETAIL-LEADERSHIP.md` (+ `.vi.md`): two tiers, five claims never mixed, what counts as 100,000 orders per day, the sector star-ranking method, case files, the license-fee ("0 VND") scope, where the message goes, plan for PR B–D. Linked from POSITIONING, STRATEGY, RED-THREAD; AGENTS.md loads it before any positioning or content task. The platform North Star is unchanged. Test `test/retail-leadership.test.mjs`.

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
