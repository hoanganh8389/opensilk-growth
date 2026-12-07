# OpenSilk Growth

**English** · [Tiếng Việt](README.vi.md)

<!-- opensilk:value:start -->
> **Stop wasting AI tokens rebuilding the same business infrastructure.**
>
> Every time we vibe-code a business application, AI tends to rebuild master data, document workflows, permissions, database structures and integrations. What if most of that foundation was already available?
>
> - Start with 90% done. Build with Dual Trust.
> - AI does not rebuild the foundation. People do not need to become technical experts. Both focus on the business.
> - Own your code and your data.
>
> <sub>The 90% figure is a design target, not a measured result. Actual results depend on scope and implementation. Proof: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### The distribution engine behind OpenSilk: one value statement, one keyword map, one repo standard, audited by GitHub Actions.

Every OpenSilk and Bizcity Open repo describes the same promise and links the same proof. This repo is where that is written once and checked everywhere, so each product does not have to market itself to developers from scratch.

**Two directions, two repos.** This repo owns the **marketing direction**: vision, mission, values, value statement, keywords, claims policy and the numbers we may publish ([POSITIONING](docs/POSITIONING.md)). [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform) owns the **technical direction**: standards, contract schemas and conformance checks. Product repos link to both instead of writing their own.

## What is here

| Path | What it holds |
| --- | --- |
| [`brand/messaging.json`](brand/messaging.json) | The value statement (EN + VI), goals, closing line, and the **claims policy** for the 90% figures |
| [`registry/repositories.json`](registry/repositories.json) | Every repo: role, GitHub description, topics, profile of required files, keyword targets |
| [`registry/keywords.json`](registry/keywords.json) | What developers search for, grouped in clusters; "Start with 90% done" is the north star |
| [`registry/skills.json`](registry/skills.json) | Every Agent Skill, its home repo and mirrors |
| [`registry/entities.json`](registry/entities.json) | Canonical entities (OpenSilk, Open-Kế Toán, Clone Everything, Dual Trust…): one id, one description, for search and AI engines |
| [`automation/`](automation) | Node scripts, no dependencies: audit, README blocks, metadata sync, discovery, skill validation, llms.txt, visibility |
| [`skills/`](skills) | Growth skills for agents: repo SEO, skill discovery, skill publishing, AI-search optimization, benchmark publishing, content writing, community seeding |
| [`docs/POSITIONING.md`](docs/POSITIONING.md) | Vision, mission, North Star, values, publishable numbers (targets, not measured) and showcase |
| [`docs/STRATEGY.md`](docs/STRATEGY.md) | Positioning, funnel, keyword map, 90-day plan, metrics |
| [`docs/GEO.md`](docs/GEO.md) | GEO standard: what every repo, fork and business repo publishes (`docs/geo.json`), honest trust status, how it spreads |
| [`docs/DISTRIBUTION.md`](docs/DISTRIBUTION.md) | Playbook to get developers using the skills: enforced rules, release checklist, channels |
| [`llms.txt`](llms.txt), [`ECOSYSTEM.md`](ECOSYSTEM.md) | Generated map of the ecosystem for AI search engines and people |

## Standardize a repo's SEO with GitHub Actions

Add one file to any OpenSilk repo:

```yaml
# .github/workflows/opensilk-seo.yml
name: OpenSilk SEO
on: { push: { branches: [main] }, pull_request: {}, workflow_dispatch: {} }
jobs:
  seo:
    uses: hoanganh8389/opensilk-growth/.github/workflows/repo-seo.yml@main
```

On every push it checks: required files for the repo's profile, the generated value and ecosystem blocks are current, every "90%" is qualified as a target, skills have valid frontmatter, primary keywords appear, and the GitHub description and topics match the registry. [`ecosystem.yml`](.github/workflows/ecosystem.yml) audits all registered repos weekly and can sync metadata on demand (secret `OPENSILK_ADMIN_TOKEN`).

## Run it locally

Requires Node ≥ 22.12 and, for GitHub reads, `gh auth login` or `GITHUB_TOKEN`. Clone the repos side by side (`../opensilk-agent-kit`, …).

```bash
npm test                                                     # the standard's own tests
npm run audit                                                # every repo: local checkout if present, else GitHub → reports/seo-audit.md
npm run blocks -- --repo opensilk-crm-kit --dir ../opensilk-crm-kit --write   # write value + ecosystem blocks
npm run sync                                                 # dry run: description + topics → GitHub
npm run sync -- --apply                                      # write them
npm run new-skill -- --name opensilk-pos --home opensilk-erp-kit --needs pos --job "Build a POS" --uses "open-silk + open-ketoan" --when "the user wants a POS"   # compliant skill, registered
npm run skills                                               # validate SKILL.md files and mirrors
npm run sitemap                                              # regenerate llms.txt and ECOSYSTEM.md
npm run discover                                             # public repos that look like OpenSilk but are unregistered
npm run visibility                                           # GitHub search rank per keyword + AI-engine checklist
```

## Change the message

Edit `brand/messaging.json`, run `npm test`, then `npm run blocks -- --repo <name> --dir <path> --write` for each repo and commit there. The audit fails any repo whose block is out of date, so drift is visible.

## Add a product to the ecosystem

1. Add it to `registry/repositories.json` (role, description with its primary keyword, topics, `short` labels) and to the `targets` of its keyword clusters.
2. Add its skill to `registry/skills.json`.
3. In the repo: required files, generated blocks, the workflow file above.
4. `npm run sync -- --repo <name> --apply`, `npm run sitemap`.

<!-- opensilk:scoreboard:start -->
## Vision and scoreboard for AI-built business applications

**Vision:** Anyone can build and own trustworthy software with AI.

**Mission:** Democratize ownership of technology, data and business operations, so people and AI can build, use, replace and upgrade applications independently as one continuous, trusted, self-owned system.

**North Star:** Time and cost to turn a business intent into a correct, safe, verifiable and maintainable result, not lines of code generated.

| North Star metric | D90 target | D365 target |
| --- | ---: | ---: |
| PE03 · Cost per accepted app reduction | ≥ 40 % | ≥ 60 % |
| PE04 · Time to trusted app reduction | ≥ 50 % | ≥ 70 % |
| AD11 · Organic agent selection rate | ≥ 15 % | ≥ 35 % |
| BR03 · Business reuse rate | ≥ 40 % | ≥ 65 % |
| FW01 · Verified learning conversion | ≥ 75 % | ≥ 95 % |
| FW03 · Known error recurrence | ≤ 15 / 1000 runs | ≤ 4 / 1000 runs |
| TR08 · Context continuity task success | ≥ 90 % | ≥ 98 % |
| AP01 · Repeat adoption | ≥ 35 % | ≥ 60 % |
| AP03 · Verified cross-app agent task rate | ≥ 90 % | ≥ 98 % |

<sub>These are R&D targets, not measured results; baselines are being measured. Live status, evidence and all 59 metrics: [OpenSilk Agent Adoption Scoreboard](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/scoreboard.md) · strategy: [Bizcity Agent-Centric](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).</sub>
<!-- opensilk:scoreboard:end -->

<!-- opensilk:ecosystem:start -->
## OpenSilk ecosystem

| Repo | Role |
| --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Agent Skills catalog and Claude Code plugin marketplace |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Proof: reproducible token and cost benchmarks |
| **opensilk-growth** (this repo) | Distribution: value statement, keywords, SEO audit |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Start here: skills + pinned core + `plan/fetch/verify` tool |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: sales, purchasing, inventory, accounting, customers |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Accounting software, or post any app to a real ledger |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: one contact_id across channels, inbox |
| [clone-everything](https://github.com/hoanganh8389/clone-everything) | One business document → one app in 10 minutes |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | One Excel → one working app |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | The app you built with AI → evidence it is ready for production |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Core runtime `@bizcity/*`: master data, documents, sync |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Accounting engine (Vietnam, double-entry ledger) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Customer framework (web CRM) |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | Retail POS for store chains (P0: design, no code yet) |

_Build less infrastructure. Build more business. Own your code. Own your data._
<!-- opensilk:ecosystem:end -->

## License

[MIT](LICENSE).

<!-- opensilk:footer:start -->
---

## [Clone Everything](https://github.com/hoanganh8389/clone-everything)

**Start with 90% done.**

One Business Document. One App. 10 Minutes.

- 90% of the foundation is ready.
- Focus on your unique business logic.
- Build with trust.
- Connect applications by design.
- Own your code. Own your data.

**[Powered by OpenSilk](https://github.com/hoanganh8389/open-silk).**

⭐ [Star OpenSilk on GitHub](https://github.com/hoanganh8389/open-silk) · [Report an issue](https://github.com/hoanganh8389/opensilk-growth/issues) — Built in the open by the OpenSilk maintainers.

<sub>The 90% figure is a design target, not a measured result.</sub>
<!-- opensilk:footer:end -->

<!-- opensilk:contact:start -->
**Contact:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
