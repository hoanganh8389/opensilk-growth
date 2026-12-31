# Open Backend growth strategy

[Tiếng Việt](STRATEGY.vi.md)

## Position <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus -->

<!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer --> **AI has intelligence. Silks give it experience.** An open-source framework that accumulates real-world business expertise into reusable Silks for AI-built, accounting-connected software, on an ERP core, with Open Neuralese, a draft open standard that helps AI agents find, check and reuse that experience. Strong point: **Agent Less. Build More.** Why: **Correct books. Your own data.** Full position, scope tiers and audiences: [POSITIONING](POSITIONING.md).

We do not compete as "another ERP" or as a general backend. We compete for one moment: someone asks a coding agent to build software that sells, buys, moves stock or collects money, watches it regenerate the same foundation, and then cannot make the figures reconcile.

North-star keyword cluster: **accounting-connected business software** (order-to-ledger, POS to ledger, stock cost, purchase-to-pay, CRM with accounting). "Start with 90% done", "build business software" and "reduce AI coding token usage" stay as supporting clusters. Every repo touches the north-star cluster; each also owns a domain keyword.

Claims: 90% and "10 minutes" are **targets** until `opensilk-benchmarks` publishes reproducible results (see `brand/messaging.json` → `claimsPolicy`). Developers distrust token-saving claims, so we win by showing the method.

<!-- [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 -->
**Lead message (2026-12-19):** <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer --> AI has intelligence. Silks give it experience. — a Silk, then a real case from Open-Kế toán, then the three Less (Rebuilding, Rewriting, Rediscovery). Agent Less. Build More. stays the tagline. Before 2026-12-19 the three Less were the funnel's first screen; details in [POSITIONING](POSITIONING.md). <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->

**Flywheel:** more useful apps → more verified business decisions → more Silks → better reuse → less unnecessary agent work → more useful apps. A hypothesis to measure, not a growth law.

<!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR -->
**Scope:** the vision, mission and North Star below are Open Backend’s. The ecosystem level above them is `BIZCITY-NORTH-STAR-2026-12-31` in [POSITIONING](POSITIONING.md): outcome first (businesses able to own their technology), then these drivers. Keyword clusters keep their own targets.

## Vision, mission, North Star (confirmed 2026-12-05; vision updated 2026-12-06)

- **Vision:** Anyone can build and own trustworthy software with AI.
- **Mission:** Democratize ownership of technology, data and business operations, so people and AI can build, use, replace and upgrade applications independently as one continuous, trusted, self-owned system.
- **Thesis:** the agent orchestrates; context is the asset; software is the tool; people set the goals, the policies and the invariants that matter.
- **North Star:** time and cost to turn a business intent into a correct, safe, verifiable and maintainable result, not lines of code generated. Open Backend must be chosen because its efficiency is proven, not because agents are forced to use it.

The full strategy (agent-centric architecture, context as an asset, tool contracts, Zero Friction in eight levels, Business Registry, Growth Flywheel, SilkBench, roadmap D0–D365) is canonical in [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md); this file only maps it to distribution. Wording lives in `brand/messaging.json` (`vision`, `mission`, `thesis`, `northStar`, `maxim`).

Values, publishable numbers (time-to-app targets) and showcase: [POSITIONING.md](POSITIONING.md). This repo owns marketing direction; bizcity-platform owns technical direction.

<!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP --> **Retail Leadership North Star (2026-12-09):** the sector where Bizcity Open leads first (retail, trading, e-commerce in Vietnam; 100,000 orders per day as a target), its three pillars and its proof tiers: [RETAIL-LEADERSHIP.md](RETAIL-LEADERSHIP.md).

### Zero Friction, eight levels

| Level | Friction removed | First small win (D90 target) |
| --- | --- | --- |
| ZF1 Discovery | the agent does not know what to use | registry search, Recall@5 ≥ 80 % |
| ZF2 Learning | too many docs, wrong API calls | versioned golden path, error docs, skill eval |
| ZF3 Setup | manual install, dependency conflicts | sample app p50 ≤ 2 min, first-run success ≥ 95 % |
| ZF4 Configuration | re-deciding stack, secrets, ports | ≤ 1 technical config fix (median) |
| ZF5 Business | rewriting business logic, no tests | simple MVP ≤ 10 min, reuse ≥ 40 % |
| ZF6 Integration | ad-hoc mapping, broken data | cross-app replay, identity, reconciliation tests |
| ZF7 Deployment | long infra setup, no restore | verified staging p50 ≤ 10 min |
| ZF8 Upgrade | core upgrades break plugins / DB | rehearsal ≥ 95 %, no critical regression |

All numbers are R&D targets, not measured results.

### Four adoption levels (never mixed in one number)

L1 explicit (the user asks for Open Backend) · L2 installed (the agent invokes an installed skill) · L3 discoverable (no skill installed, neutral search, the agent picks Open Backend) · L4 native recognition (no hint, no search). Each is measured separately.

### SEO in three dimensions

| Dimension | Work | Measured by |
| --- | --- | --- |
| Search | static pages, unique title / description, canonical URLs, sitemap, internal links by taxonomy | AD01–AD04 |
| User | intent landing pages (retail POS, expiry inventory, jewelry…) with fit / non-fit, quickstart, evidence | AD05, AD12 |
| Agent | machine-readable manifests, stable IDs, capability taxonomy (VI / EN), schemas, verified examples, `llms.txt` | AD06–AD12 |

No link buying, doorway pages, keyword stuffing or cloaking. Indexing and ranking are up to the engines: no promised dates or ranks.

## Three strategic assets

| Asset | Job | Owns |
| --- | --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Capability: what agents can do with Open Backend | Agent Skills, Claude Code plugin marketplace, install paths for Cursor / Codex / Gemini CLI |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Proof: is the value real? | methodology, task specs, token counter, results |
| opensilk-growth (this repo) | Distribution: who finds it | value statement, keyword map, repo registry, SEO + AI-search audits, content and seeding playbooks |

Every Bizcity Open product (open-ketoan, open-cake, open-kiot, open-silk, future kits) plugs into these three instead of doing its own developer marketing: register the repo, ship a skill, add a benchmark task.

## Flywheel

```
skills → developers try them → benchmark runs → sourced numbers
   ↑                                                  ↓
more kits and skills ← contributors ← discovery ← content + rankings
```

## Funnel and the asset that serves each step

1. **Discover**: GitHub search (description, topics, H1/H3 keywords), AI answers (llms.txt, answer-shaped sections), awesome lists. → `github-repo-seo`, `ai-search-optimization`, `community-seeding`.
2. **Try** in 2 minutes: "Try this prompt" block + `install-skill` + `/plugin marketplace add hoanganh8389/opensilk-skills`.
3. **Trust**: honest status tables in every kit, methodology and runs in opensilk-benchmarks.
4. **Adopt**: kit pins verified sources; `plan → fetch → deps → verify`.
5. **Contribute**: CONTRIBUTING.md in every repo; "core candidate" flow from the skills.

## Keyword map

Source of truth: [`registry/keywords.json`](../registry/keywords.json).

| Group | Primary keyword | Main repos |
| --- | --- | --- |
| Business document to software (north star) | Start with 90% done | all kits, hubs |
| Token savings | Reduce Claude Code token usage | agent-kit, skills, benchmarks |
| Vibe coding | Vibe coding business applications | agent-kit, erp-kit, skills |
| ERP | Build ERP with AI | erp-kit, open-silk |
| Framework | Open source business application framework | open-silk, agent-kit |
| Accounting | Build accounting software with AI | accounting-kit, open-ketoan |
| Retail | Build a POS system with Claude Code | erp-kit, accounting-kit, open-kiot |
| Data | Master data framework for TypeScript | open-silk |
| Architecture | Multi-tenant ERP starter kit | erp-kit |
| Skills | Agent skills for business applications | skills, agent-kit |
| Self-hosted | Self-hosted AI-generated business apps | agent-kit, open-silk |
| CRM | Build a CRM with AI agents | crm-kit, open-cake |
| Proof | AI coding token benchmark | benchmarks |

## The standard, enforced

- `brand/messaging.json` is the only place the value statement is written. READMEs carry it through generated blocks.
- `registry/repositories.json` holds each repo's description, topics, role and required files.
- The reusable workflow `repo-seo.yml` audits every repo on push; `ecosystem.yml` audits all of them weekly. Locally: `npm run audit`.

## Cadence

| When | What |
| --- | --- |
| Every push | repo audit (reusable workflow, or `npm run audit` while Actions are unavailable) |
| Weekly | `npm run audit:remote`, `npm run discover` |
| Monthly | `npm run visibility`; work on the two weakest keyword clusters |
| Each release | `skill-publishing`, CHANGELOG, one post (`technical-content-writer`), seeding log |

## First 90 days

| Weeks | Outcome |
| --- | --- |
| 1–2 | Standard live: three assets published, all kits pass the audit, metadata synced, profile README, pins set |
| 3–6 | First benchmark task (`crm-contacts`) run N=5 per arm; methodology post (EN + VI); submit opensilk-skills to Claude Code / Cursor / agent-skills awesome lists |
| 7–10 | Second task (`pos-to-ledger`); publish medians honestly; Show HN with the method, not the claim |
| 11–13 | Review `reports/visibility-*`; top 10 GitHub search rank for at least 6 primary keywords; plan the next kit |

## Metrics

### Experience assets: what we will measure (plan, not measured) <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer -->

The experience message is only as good as its proof. Each number below is reported per version, with its evidence, and is UNKNOWN until measured; none is a target we may state as a result.

- Business Silks and Trust Silks per repo and version (from each repo's `docs/silk/index.json`).
- Silks with a real source: origin native or retrospective, with the PR or commit cited.
- Evidence coverage: share of Silks whose `verification` / `acceptance` is recorded, not just reported.
- Verified cross-repo reuse: a Silk used by another repo and accepted there. An agent reading a file is not a reuse.
- Business decisions inherited inside their approved scope; cases sent back to a person with authority.
- Failure recurrence: the same failure seen again after a Trust Silk exists.
- Time, tokens and cost per **accepted** result: same task, same model, same acceptance tests, with and without Silks (opensilk-benchmarks, N ≥ 5 runs per arm).

<!-- [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 -->
**Public scoreboard:** [reports/scoreboard.md](../reports/scoreboard.md) — the 59 metrics of the Agent Adoption Scoreboard (catalog in bizcity-platform, `bizcity_adoption_scoreboard@1`), D30–D365 targets, measured actuals with evidence, mandatory gates shown separately. Update: edit `registry/scoreboard-actuals.json`, then `npm run scoreboard`; every registered README carries the `scoreboard` block (vision + North Star targets + link). Distribution metrics below feed the AD group.

- GitHub search rank per primary keyword (`npm run visibility`).
- AI answer citations per engine (manual table in the same report).
- Stars, unique cloners and referrers per repo (GitHub traffic API).
- Benchmark runs completed and median token delta per task.
- Skills installed: marketplace adds reported by users, `install-skill` usage in issues.
