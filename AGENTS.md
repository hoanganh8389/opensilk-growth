# Agent instructions — opensilk-growth

This repo is the single source of truth for how Open Backend describes itself and how its repos are found. It owns the **marketing direction** (vision, mission, values, messaging, published numbers: `docs/POSITIONING.md` + `brand/messaging.json`). Technical direction (standards, contracts, conformance) belongs to bizcity-platform; do not restate technical rules here.

## Rules

- **Ecosystem North Star first (owner 2026-12-31).** <!-- [2026-12-31 11:15 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR --> Vision, verbatim: **"Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ."** Before any strategy, branding, content, README, roadmap or feature prioritization, Growth, onboarding of an app / module / Hub, or benchmark claim, load `brand/messaging.json › ecosystemStrategy` (decision `BIZCITY-NORTH-STAR-2026-12-31`, v1.0.0; records `docs/north-star/`). If a text in this repo or another drifts from it, report it; a change to the vision needs the owner, the date and both languages. Never present the vision as a result already reached.
- **Never write the value statement by hand anywhere.** Read `brand/messaging.json`. In READMEs it lives in generated blocks (`<!-- opensilk:value:start -->` … `end`); regenerate with `automation/readme-blocks/run.mjs`, never edit inside the markers.
- **Market position (owner 2026-12-14).** Open Backend is for accounting-connected business software; `brand/messaging.json › marketPosition` sets the order: position → Agent Less → three Less → Dual Trust → Business Silks → evidence → Zero Friction. `test/positioning.test.mjs` guards it; a change to the position needs the owner, the date and both languages. <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 -->
- **Agent Less leads (owner 2026-12-13; scoped by audience 2026-12-31).** <!-- [2026-12-31 11:15 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — audience scope from ecosystemStrategy.audiencePolicy; pages for business owners (bizcity.vn home, manifesto, app entry) lead with owning their technology --> Every public text for developers and agents opens with `brand/messaging.json › agentLess`: the tagline and the three Less in order. Silk numbers come from `npm run silks` only. <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->
- **Vision, mission, values, numbers.** Quote `docs/POSITIONING.md`; never restate them from memory. Time-to-app figures are targets: whole table plus qualifier, never one cell, never "% saved".
- **Claims policy.** "90%" (Start with 90% done) is a target until `opensilk-benchmarks` publishes a valid result. Every file that mentions it must also say target / goal / mục tiêu. No forbidden phrases (`claimsPolicy.forbidden`). The audit enforces this.
- **Registry first.** Repo descriptions, topics, roles and required files live in `registry/repositories.json`; keywords in `registry/keywords.json`; skills in `registry/skills.json`. Change the registry, then run the tools. Do not hand-edit GitHub metadata.
- **Strategic memory (owner decision 2026-12-09).** <!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> Before any positioning, brand, SEO / GEO, profile, campaign, content, keyword, repository onboarding or benchmark-publishing task, load `brand/messaging.json › retailLeadership` and `docs/POSITIONING.md`; read `docs/RED-THREAD.md` and `docs/RETAIL-LEADERSHIP.md` when relevant. Keep the platform North Star. Use the Vietnam retail leadership positioning and its three pillars: scoped GitHub star leadership (verified for the surveyed set, 2026-12-09; quote it with "surveyed set" and the reports/retail-star-ranking link), first-choice open-source chain automation with zero applicable license fees and a 100,000 orders/day target, and deployment experience at sector-leading chains (owner-reported until case evidence is reviewed). Never conflate star rank, market rank, throughput, license fees or production cases. Do not force the retail message into repos outside retail. Never raise a status or lower a target yourself. If the canonical source is missing, make no new claim; unrelated technical work goes on.
- **Outward actions need approval.** `sync-metadata --apply`, pushing, creating repos, posting in communities: ask first; default to dry run.
- English first; every user-facing doc has a Vietnamese edition kept in sync (`README.vi.md`, `docs/*.vi.md`).

- **New skill?** Never hand-write the first draft: `npm run new-skill -- --name … --home <kit> --needs … --job … --uses … --when …`. The audit enforces name, "Use when" description ≤ 600 chars naming Open Backend, approval + no-invent rules for builder skills, registration and mirrors.
- **User Journey Scoreboard (bizcity.vn).** <!-- [2026-12-30 09:30 PM Johnny Chu - Chu Hoàng Anh] UJS-1 --> Source `registry/user-journey.json`; run `npm run journey` after a change. Add a new dated entry to `scores[]` with new evidence; never edit an old entry, never raise a score because text changed, never add this score to the adoption, retail or Trust scores. bizcity.vn/bang-diem.md reads `reports/user-journey.json` from `main`. Owner brief: `reports/evidence/user-journey/`.
- Distribution routine (release checklist, channels, measurement): `docs/DISTRIBUTION.md`.
- **GEO.** Entities live in `registry/entities.json` (one id, one description each); every repo publishes `docs/geo.json` (`schema/geo-manifest.schema.json`); forks and new business repos bootstrap with `automation/geo-init`. Standard: `docs/GEO.md`.

## Tasks → skill

| Task | Skill |
| --- | --- |
| Create or polish a repo, fix a failing audit, set topics | `skills/github-repo-seo` |
| Write or rename an Agent Skill, skill not triggering | `skills/agent-skill-discovery` |
| Release a skill, sync mirrors | `skills/skill-publishing` |
| Visibility in ChatGPT / Claude / Perplexity answers, llms.txt | `skills/ai-search-optimization` |
| Publish a repo, fork or skill the GEO way (docs/geo.json, entity ids, trust status) | `skills/opensilk-geo` · standard `docs/GEO.md` <!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 --> |
| Quote or publish a benchmark number | `skills/benchmark-publishing` |
| Retail positioning and its claims (star rank, first choice, license fees, customer cases, throughput target) | `docs/RETAIL-LEADERSHIP.md` + `brand/messaging.json › retailLeadership` |
| Any public text (post, README section, release note) | `skills/technical-content-writer` |
| Launch plan, where to submit | `skills/community-seeding` |

## Before you finish

```bash
npm test && npm run sitemap -- --check && node automation/validate-skills/run.mjs && node automation/audit-readme/run.mjs --repo opensilk-growth --dir . && npm run journey:check && npm run retail:scoreboard:check && npm run retail:ranking:check && npm run retail:evidence:check
```
