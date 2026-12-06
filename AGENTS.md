# Agent instructions — opensilk-growth

This repo is the single source of truth for how OpenSilk describes itself and how its repos are found. It owns the **marketing direction** (vision, mission, values, messaging, published numbers: `docs/POSITIONING.md` + `brand/messaging.json`). Technical direction (standards, contracts, conformance) belongs to bizcity-platform; do not restate technical rules here.

## Rules

- **Never write the value statement by hand anywhere.** Read `brand/messaging.json`. In READMEs it lives in generated blocks (`<!-- opensilk:value:start -->` … `end`); regenerate with `automation/readme-blocks/run.mjs`, never edit inside the markers.
- **Vision, mission, values, numbers.** Quote `docs/POSITIONING.md`; never restate them from memory. Time-to-app figures are targets: whole table plus qualifier, never one cell, never "% saved".
- **Claims policy.** "90%" (Start with 90% done) is a target until `opensilk-benchmarks` publishes a valid result. Every file that mentions it must also say target / goal / mục tiêu. No forbidden phrases (`claimsPolicy.forbidden`). The audit enforces this.
- **Registry first.** Repo descriptions, topics, roles and required files live in `registry/repositories.json`; keywords in `registry/keywords.json`; skills in `registry/skills.json`. Change the registry, then run the tools. Do not hand-edit GitHub metadata.
- **Outward actions need approval.** `sync-metadata --apply`, pushing, creating repos, posting in communities: ask first; default to dry run.
- English first; every user-facing doc has a Vietnamese edition kept in sync (`README.vi.md`, `docs/*.vi.md`).

- **New skill?** Never hand-write the first draft: `npm run new-skill -- --name … --home <kit> --needs … --job … --uses … --when …`. The audit enforces name, "Use when" description ≤ 600 chars naming OpenSilk, approval + no-invent rules for builder skills, registration and mirrors.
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
| Any public text (post, README section, release note) | `skills/technical-content-writer` |
| Launch plan, where to submit | `skills/community-seeding` |

## Before you finish

```bash
npm test && npm run sitemap -- --check && node automation/validate-skills/run.mjs && node automation/audit-readme/run.mjs --repo opensilk-growth --dir .
```
