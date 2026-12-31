# Open Backend positioning: vision, mission, values and numbers

[Tiếng Việt](POSITIONING.vi.md)

This is the canonical **marketing and communication direction** for Open Backend and every Bizcity Open product. Posts, landing pages, README intros, release notes and talks quote this page. The machine-readable copy is [`brand/messaging.json`](../brand/messaging.json) (`positioning`, `timeTargets`, `showcase`, `claimsPolicy`); change it there and here in the same pull request.

## The BizCity ecosystem North Star <!-- [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — owner direction 2026-12-31: ecosystem-level vision -->

> **An ecosystem that empowers as many Vietnamese businesses as possible to become capable of owning and controlling their technology.**
>
> Vietnamese original, which governs: **Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ.**

Decision `BIZCITY-NORTH-STAR-2026-12-31` v1.0.0. This is the **destination**, not an achievement. It sits above everything below: the rest of this page is the direction of Open Backend, the technical foundation, not of all BizCity.

**Mission** (owner approved 2026-12-31): <!-- [2026-12-31 11:32 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — owner approved the canon content --> Empower Vietnamese businesses of every size with open technology, practical knowledge, AI-enabled methods and a network of experts, so they can build, deploy, operate, adapt and control their own software, data and knowledge without being locked into a single provider.

**Promise:** Your software. Your data. Your technology.

| ID | Value | Builds on |
| --- | --- | --- |
| V01 | Ownership | Ownership |
| V02 | Accessibility | Zero Friction, Pay for What You Use |
| V03 | Evidence and Trust | Dual Trust, Trust Is Evidence |
| V04 | Openness and Interoperability | Standalone by Default. Connected by Design, Small Core. Unlimited Business |
| V05 | Compounding Knowledge | Three Less, Silk, Open BA |
| V06 | Empowerment | Owner First, Hub, community |

**Strategic objectives:**

1. More businesses able to own their technology: households, SMEs, chains.
2. Lower the barrier to take over: time and cost from need to independent operation.
3. Useful, quality technology: standalone modules, connected data, one accounting core that posts.
4. Multiply capability through education: Hubs and Masters train and hand over, never a required gate.
5. Grow shared assets from real problems; a business’s private data is never public by default.
6. Sustain through valuable services, never by locking a business in.

**Who leads with what:** business owners — own your technology with AI; business apps — pain, result, readiness, data rights; developers and agents — the experience hero, Agent Less, Three Less; the acquisition campaign stays a campaign and never outranks the ecosystem goal. Full matrix: `brand/messaging.json › ecosystemStrategy.audiencePolicy`.

**Ecosystem North Star (definition owner approved 2026-12-31):** VTOC-Live — distinct Vietnamese businesses with verified capability to own their technology on a system in real operation. Current value: **not measured (UNKNOWN)**. Gates O1–O6, funnel and receipts: [decision record](north-star/DECISION.md) (Vietnamese). The Open Backend time-and-cost North Star below is a driver and is unchanged.

**The question for every decision:** does this make more Vietnamese businesses actually capable of owning their technology?

## Who owns which direction

| Direction | Repository | Holds |
| --- | --- | --- |
| **Marketing, communication, content** | [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) (this repo) | Vision, mission, values, value statement, keywords, claims policy, published numbers, showcase |
| **Technical** | [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform) | Standards, contract schemas, conformance checks, Lean Dual Trust canon |
| **Proof** | [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Reproducible runs behind any measured number |

A product repo does not invent its own vision or numbers: it links here for the message and to bizcity-platform for the technical rules.

<!-- [2026-12-08 08:19 PM Johnny Chu - Chu Hoàng Anh] RED-THREAD --> **Why it matters (the red thread):** [RED-THREAD](RED-THREAD.md) — "Correct books. Your own data.", the sourced pain map of accounting software, and the roles: Open Backend is the foundation, open-ketoan is where Dual Trust becomes real.

## The hero: AI has intelligence. Silks give it experience. <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer -->

> **AI HAS INTELLIGENCE. SILKS GIVE IT EXPERIENCE.**
>
> **Open Backend — the open experience layer for AI.**

AI models reason well and know a lot from their training data. They do not have the direct experience of the people who set up, ran, repaired and accepted real business software: the exceptions, the failed attempts, the rules a chief accountant settled. **Silks** package that grounded experience as assets any AI can find, check and inherit instead of researching again, whichever model vendor it comes from.

| Part | What it is |
| --- | --- |
| **Silks** (the asset) | Real-world experience: rules, exceptions, decisions and lessons. Two kinds only: **Business Silk** (business rules, decisions, exceptions) and **Trust Silk** (engineering lessons, failures, invariants, verification). Experience is what both are; there is no third "Experience Silk". |
| **ERP core** (where it runs) | Documents, data, access, workflow, sync and the accounting contracts. |
| **Three Less** (the benefit) | Less Rebuilding, Less Rewriting, Less Rediscovery. |
| **Compounding** (the expected growth) | Each project may add or improve a Silk, so the next project inherits more. An aim, not a measured result. |

**Order, always:** Silks → a concrete case from the ERP repository → Three Less. Do not lead with a framework list or a token promise before the reader knows what a Silk is.

Cases used today (real files on `main`; most are drafts, so never call them "verified"):

- **Business** — [FEFO inventory](https://github.com/hoanganh8389/open-ketoan/blob/main/docs/silk/inventory.fefo-picking.silk.md): Pick stock by earliest expiry.
- **Business** — [Debt reconciliation](https://github.com/hoanganh8389/open-ketoan/blob/main/docs/silk/accounting.debt-reconciliation.silk.md): Match payments, documents and accounting balances.
- **Business** — [Stock replenishment](https://github.com/hoanganh8389/open-ketoan/blob/main/docs/silk/inventory.replenishment-transfer.silk.md): Calculate store replenishment needs without duplicate transfer requests.
- **Trust** — [Authorization](https://github.com/hoanganh8389/open-ketoan/blob/main/docs/silk/trust.action-authorization.silk.md): Reject unauthorized actions without changing data.
- **Trust** — [Worker isolation](https://github.com/hoanganh8389/open-backend/blob/main/docs/silk/trust.worker-isolation.silk.md): Learn how to isolate worker failures and resume durable work.

- **Source of truth:** `brand/messaging.json › silkExperience` (hero, lead, examples) and `oneLiner`, `category`, `thesis`, `closing`, `marketPosition`. The generated `campaign` block shows it on **open-silk, opensilk-growth and bizcity-platform** only.
- **"Any AI model"** states the model-agnostic aim for an agent that can read the standard; it does not promise the same result on every model.
- **Ownership:** marketing words here; the Silk standard, checks and provenance in [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform); runtime and framework in [open-backend](https://github.com/hoanganh8389/open-backend); proof in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

## The website story: build together, one module per agent <!-- [2026-12-29 10:21 PM Johnny Chu - Chu Hoàng Anh] OBF-1 — owner 2026-12-29: Open Backend first on bizcity.vn -->

> **Build open-source business software together, with AI.**
>
> One shared foundation where developers and hundreds of AI agents can build business applications together.
>
> Each agent owns one module. Build together, learn together and accumulate experience together.

Open Backend is an open-source, self-hostable backend and business application framework for developers and AI agents to build independent modules together, sharing foundations, contracts and reusable experience.

**Build together. Learn together. Reuse what works.**

- **Where it leads:** the home page and the Open Backend page of bizcity.vn. The experience hero above stays the hero of the three foundation READMEs; KILL SAAS NOW stays the campaign of the product and kit repositories.
- **Vision, not a count:** "hundreds of agents" is what the foundation is designed for. Where the model is explained, say it is where we are heading. Never publish a number of running agents without receipts.
- **Not an orchestrator:** lanes and modules organise responsibility (an owner, a scope, a definition of done). Do not call Open Backend an automatic multi-agent orchestrator.
- **A Silk only when there is something new:** reuse, evolve, create or do nothing. A merged PR or a test is not a Silk by itself.
- **Source of truth:** `brand/messaging.json › collaboration` (hero, model, learning loop, tagline). open-hub generates its page text from it.

## The campaign: KILL SAAS NOW <!-- [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — owner decision 2026-12-15 (image): the single acquisition campaign -->

> **KILL SAAS NOW.**
> **10 minutes. 90% done.**
> **If you want.**
<!-- [2026-12-15 07:46 PM Johnny Chu - Chu Hoàng Anh] KSN — owner second image: "90% done", no tagline -->

**Kill one SaaS. Own your business.**

- **Own your customers** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Own your sales** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Own your numbers** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Own your technology** — [Open Backend](https://github.com/hoanganh8389/open-backend).

<!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer --> Since 2026-12-19 this is the campaign of [awesome-kill-saas](https://github.com/hoanganh8389/awesome-kill-saas) and of the product and kit repositories. The three foundation repositories (open-silk, opensilk-growth, bizcity-platform) lead with the experience hero above and keep KILL SAAS NOW as one optional link in their footer. It does not replace the product positioning below. The category line, Agent Less, Open Neuralese and Dual Trust stay the product identity.

- **Source of truth:** `brand/messaging.json › campaign` (hero, tagline, the four promises, one hook per repo, colours red #b50916 / white / black). Every README gets it from the generated `campaign` block and the `footer` block; do not copy it by hand.
- **Clone Everything, Excel / Screenshot / HTML to Anything** are tools of this campaign, not campaigns of their own. Their names, commands and URLs stay; `Vibe Anything` is retired as a campaign and kept as an alias.
- **Kill** means ending a subscription by choice, after migration, backup and acceptance. Never urge cancellation first; keep a SaaS that is the right choice. Never say "SaaS is dead".
- **Numbers:** the hero lines are owner-approved slogans (`claimsPolicy.approvedSlogans`) and carry no footnote. Any other 90% or speed figure still follows the claims policy below, and the forbidden list still applies.

## Category and market position: the Neuralese framework for accounting-connected business software <!-- [2026-12-15 05:39 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: OpenSilk is the open-source Neuralese framework for AI-built, accounting-connected business software --> <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus -->

> **An open-source, self-hostable, experience-driven backend for developers and AI agents.** <!-- [2026-12-27 10:35 PM Johnny Chu - Chu Hoàng Anh] OBM-1 — owner 2026-12-27: Open Backend category -->
>
> Accounting-connected business software stays the focus of the business framework inside it. Formerly: The open-source Neuralese framework for accumulating real-world business expertise for AI-built, accounting-connected software.

That sentence is the category we aim for, not a statement that the market has chosen us and not a claim that Open Neuralese is finished. Public introductions say what exists today: **An open-source framework that accumulates real-world business expertise into reusable Silks for AI-built, accounting-connected software, on an ERP core, with Open Neuralese, a draft open standard that helps AI agents find, check and reuse that experience.** Open Backend is not a framework for every kind of software.

**Message hierarchy**, always in this order (owner 2026-12-19): the experience hero → Silks (Business + Trust) → concrete ERP cases → the three Less (Agent Less) → Open Neuralese → Dual Trust → public evidence → Zero Friction.

**Accounting-connected** means software whose data or processes affect revenue, cost, assets, stock, debt, cash, tax, payroll or the documents behind the books, directly through a contract or indirectly through a controlled source and a recording step. It does not mean every app is accounting software, or that every app posts to a ledger.

| Tier | Scope | Examples | Rule |
| --- | --- | --- | --- |
| **A. Accounting core** | posting, reconciliation, books | ledger, AR/AP, stock cost, period close | only Open-Kế Toán posts journal entries in this architecture; a person with authority sets the policy |
| **B. Operational finance** | creates money, stock or obligations | POS, sales, purchasing, stock, production, assets, payroll | standard documents and events, idempotency, scoped access, reconciliation |
| **C. Accounting-adjacent** | upstream of the books | CRM, contracts, approvals, procurement, HR | no forced ledger posting; name the trigger that creates a financial event |
| **D. General tooling** | no financial link | landing pages, notes, prototypes | AgentLess and the Anything skills may help; never force Open Backend or promise an accounting benefit |

Not a priority: games, consumer social, media editors, general backend-as-a-service, websites of any kind. Developers may still use the framework there; the roadmap and the marketing do not chase it.

**Who we serve**

| Who | Job | Pain | Way in |
| --- | --- | --- | --- |
| Vibe coder, developer, AI builder | ship a business app that passes its tests | AI rebuilds sign-in, master data, documents and rules; figures come out wrong | the AgentLess prompt, then a kit |
| Owner, chain owner | own the data and the app, then grow | licence and vendor lock-in, double entry, books that drift | the order-to-ledger flow |
| Accountant, CFO, setup expert | correct, reconcilable, explainable figures | stock cost, inventory, debt, period close | a worked case and its business tests |
| Contributor, integrator | make assets the next person reuses | missing contracts, lost knowledge, no credit | a Business Silk, shared with consent |

First market: retail, trading and e-commerce in Vietnam, then other accounting-connected sectors. The framework stays usable anywhere.

Machine copy: `brand/messaging.json › marketPosition`. Look, voice and templates: [BRAND](BRAND.md).

## The one strong point: Agent Less <!-- [2026-12-14 12:20 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — owner direction 2026-12-13: Agent Less and the three Less lead all public communication -->

**Agent Less. Build More.** — *Why pay AI to solve the same problem twice?*

Three advantages, always all three and always in this order:

| | What is reused | Layer | Owner of the source |
| --- | --- | --- | --- |
| **Less Rebuilding** | Foundation | Open Backend Framework | open-silk |
| **Less Rewriting** | Code and capabilities | Open BA (open-source business analysis library, formerly Open Library) <!-- [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — owner 2026-12-22: Open Library renamed Open BA --> | the owning repo, indexed in bizcity-platform |
| **Less Rediscovery** | Business knowledge | Silk Thread | the business repo |

- **The order of a public page:** strong point → three Less → Business Silks → quick start → proof → business applications → Dual Trust and faster verification → capabilities → architecture → contributing → vision.
- Dual Trust, the test runner, UAR, UIF, documents, views and the rest are **support**: they never sit beside the three Less as equal headlines.
- **Not "Less Discovery":** finding something new is valuable; Rediscovery is finding it again.
- **Business Silks:** counts come from [`registry/silk-inventory.json`](../registry/silk-inventory.json) (`node automation/silk-inventory/run.mjs`). "Thousands" is a **target** and the same line says so; functions, tests and files are not Silks.
- **Compounding:** that rediscovery cost falls round after round is a hypothesis until opensilk-benchmarks measures it.
- AgentLess is the way in, never a gate: no framework, account, star or share is required for a first result.

Machine copy: `brand/messaging.json › agentLess`.

## Open Neuralese: the semantic layer behind the three Less <!-- [2026-12-15 05:39 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: OpenSilk is the open-source Neuralese framework for AI-built, accounting-connected business software -->

**Open Neuralese is our open semantic standard for helping AI agents discover, understand, reuse, verify and evolve business knowledge and capabilities.** An agent that can find what already exists, read how far it can be trusted and load only what it needs does not rebuild, rewrite or rediscover it.

Today it is a draft (open_neuralese@1, 0.1.0-draft): a deterministic, versioned projection of Business Silks, functions and contracts into structured records that carry identity, provenance, version, trust status and a token budget. The other asset types are planned.

**What it is not.** Open Neuralese is not latent communication between models, not an embedding format and not an established international standard. The name describes a structured representation written for agents; it says nothing about how models communicate internally.

The five verbs, always in this order: **discover, understand, reuse, verify, evolve**. Open Neuralese is the major differentiator of Open Backend, but it does not replace the strong point: Agent Less stays the headline, and Open Neuralese is how an agent gets to the assets behind the three Less.

**Seven asset types** (status checked against bizcity-platform `a582b8a` on 2026-12-15):

| Asset type | Status | What the agent gets | Source of truth |
| --- | --- | --- | --- |
| 1. Business Silk | implemented | business rules, exceptions and decisions (silk.mjs project) | `docs/silk/<id>.silk.md` |
| 2. Function | implemented | public functions in Open BA (library-agent.mjs project) | `library/<lib>/<version>.json` |
| 3. Contract | partial | contract symbols projected; JSON Schema contracts planned | `library symbols with role CTR; schema/**` |
| 4. Framework | planned | framework packages and their rules | `packages and their canon` |
| 5. Workflow | planned | business flows | `flow definitions, the Flow section of a Silk` |
| 6. Evidence | planned | verification runs behind a claim | `bizcity_verification_run@1, library/_impact/evidence/` |
| 7. Failure Knowledge | planned | known failures and their fixes | `Failure Ledger, bizcity_failure_map@1` |

Not every asset becomes a `.silk.md` file: each type keeps its own source, and Open Neuralese projects it. The authoritative copy stays in the source repository; indexes are derived and rebuildable.

**Capabilities by maturity** (published separately, never merged into one status):

- **Implemented:** Business Silk projection in three levels with a token budget, which reports a budget that is too small instead of dropping rules; function and contract-symbol projection from Open BA; Open Library serves Silk projections as JSON and Markdown, and lists them in llms.txt (bizcity.vn); kit AGENTS.md files and AgentLess Skill v0.1.1 tell agents to look up and project before writing.
- **Experimental:** optional neuralese: block (concepts, aliases) in a .silk.md; no Silk carries one yet.
- **Planned:** framework, workflow, evidence, failure knowledge and JSON Schema contracts; a labelled question set for Silk discovery (Recall@5, Success@3).
- **Blocked:** controlled agent benchmark of Silk retrieval vs Neuralese retrieval (budget not approved).

**How the names fit together**

| Name | Role |
| --- | --- |
| **Open Backend** | the framework: the foundation agents do not rebuild, and the project that publishes Open Neuralese |
| **Open Neuralese** | the semantic standard: how an agent finds an asset, reads what it is and how far to trust it, within a token budget |
| **Business Silks** | business knowledge assets, the first asset type Open Neuralese describes |
| **Open BA** | the open-source business analysis library (formerly Open Library) that indexes and serves the assets |
| **AgentLess Skill** | an independent skill that picks the simplest safe route; in an Open Backend project it sends the agent to the library first |

**Claims.** No measured saving, accuracy gain or superiority is claimed until opensilk-benchmarks publishes a controlled agent run. The only numbers today are static: on 11 open-ketoan Silks the compact projection keeps 64 of 64 rules and is about 4% smaller than the existing `show essence` view, so the value is structure and trust status, not compression. Say "draft", "open semantic standard" and "for agents"; never say native latent communication, an international Neuralese standard, or that Neuralese saves tokens or cost.

Machine copy: `brand/messaging.json › openNeuralese` and `› openLibrary`. Technical standard: [open_neuralese@1](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/standard/OPEN-NEURALESE-v1.md). Plan and scoreboard: [PHASE-007 · 35](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/phases/PHASE-007-ECOSYSTEM-MATURITY/35-OPEN-NEURALESE-POSITIONING.md).

## Vision, mission, thesis, North Star (owner-confirmed 2026-12-05; vision updated 2026-12-06)

Machine copy: top-level `vision`, `mission`, `thesis`, `northStar`, `maxim` in `brand/messaging.json`. The full agent-centric strategy behind them is in [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).

- **Vision:** Anyone can build and own trustworthy software with AI.
- **Mission:** Democratize ownership of technology, data and business operations, so people and AI can build, use, replace and upgrade applications independently as one continuous, trusted, self-owned system.
- **Thesis:** Intelligence is not experience. Capture real-world expertise as reusable Silks. Models change; experience can compound. People keep the authority over business intent, policies and invariants. <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer --> (Replaces "The agent orchestrates. Context is the asset. Software is the tool.")
- **North Star:** Time and cost to turn a business intent into a correct, safe, verifiable and maintainable result, not lines of code generated. Metrics and targets: [scoreboard](../reports/scoreboard.md).
- **Maxim:** Don't rebuild the foundation. Build the business. Build trust into every step. Make every verified outcome a reusable asset.

## Retail Leadership North Star (owner decision 2026-12-09) <!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP -->

A second tier under the platform North Star above, which stays as it is. Machine copy: `brand/messaging.json › retailLeadership`; playbook, proof tiers and allowed sentences: [RETAIL-LEADERSHIP](RETAIL-LEADERSHIP.md).

- **Positioning:** Bizcity Open aims to be Vietnam's first-choice open-source ecosystem for retail-chain setup, automation, optimization, standardization and systemization, with zero software license fees for its open-source components and a scale target of 100,000 orders per day.
- **Three pillars:** (1) among the top in Vietnam: rank 2 of 7 in the surveyed set by total GitHub stars of open-source retail/accounting repositories, 2026-12-09 ([reports/retail-star-ranking](https://github.com/hoanganh8389/opensilk-growth/tree/main/reports/retail-star-ranking)); (2) first-choice positioning, zero applicable license fees, 100,000 orders per day (target, not measured); (3) implementation experience at chains in the top three of their sector (owner-reported until case files are reviewed).
- **Rule:** star rank, first-choice positioning, license fees, customer cases and the 100k target are five separate claims; one never proves another. Open Backend stays multi-sector; repos outside retail do not carry the 100k line.

## Category and core point <!-- [2026-12-07 11:34 AM Johnny Chu - Chu Hoàng Anh] TRUST-FIRST --> <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus -->

- Category: **The open-source Neuralese framework for accumulating real-world business expertise for AI-built, accounting-connected software.** (Owner direction 2026-12-19, <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer -->; before: "The open-source Neuralese framework for AI-built, accounting-connected business software", owner direction 2026-12-15; replaces "An open-source, AI-native foundation for accounting-connected business software" of 2026-12-14.) <!-- [2026-12-15 05:39 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: OpenSilk is the open-source Neuralese framework for AI-built, accounting-connected business software -->
- Why: **Correct books. Your own data.** ([RED-THREAD](RED-THREAD.md))
- Supporting target: **Start with 90% done** is a design target for the reusable foundation, not the headline and not a saving.
- **Core point:** AI does not need to rebuild the foundation. People do not need to become technical experts. Both focus on the business, using ready-made skills: **Clone Everything**, **Excel to Anything**, **Screenshot to Anything**.
- **Show the value in seconds:** the open-silk README shows the capabilities with their real status and the two sides of Dual Trust (generated `capabilities` block). Never present a planned capability as shipped.

## Value statement

- One-liner: **AI has intelligence. Silks give it experience.** <!-- [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: experience layer -->
- Three Less question: **Why pay AI to solve the same problem twice?**
- Strong point: **Agent Less. Build More.** — Less Rebuilding. Less Rewriting. Less Rediscovery.
- Market line: **An open-source framework that accumulates real-world business expertise into reusable Silks for AI-built, accounting-connected software, on an ERP core, with Open Neuralese, a draft open standard that helps AI agents find, check and reuse that experience.** · red thread: **Correct books. Your own data.**
- Campaign line for developers (supporting, a target): **Start with 90% done. Just add your business document.**
- Product line: **One business document. One business application.**
- Campaign: **Vibe Anything. Build with Trust.**
- Closing: **More projects. More Silks. More experience to inherit.** (before: "The more we build, the less we need to build again.")

## Values

1. **Small Core. Unlimited Business.** The shared core stays small; business grows as extensions.
2. **Standalone by default. Connected by design.** Apps exchange identities, documents, APIs and events, never each other's databases.
3. **Dual Trust.** Technical Trust for every app; Business & Accounting Trust where it applies.
4. **Trust is evidence, not a badge or a promise.** Skipped, stale or missing checks are shown as such.
5. **Ownership.** The customer owns the repository, the data and the deployment.

Principles (Lean Dual Trust): Zero Core Duplication · Minimal Kernel · Business as Extension · API/MCP First · Pay for What You Use · Stable Contracts · Trust Without Bloat.

## Numbers we may say, and how

Every number below is a **design target or reference estimate, not a measured result**. Rules:

- Always print the qualifier next to the number.
- Quote the whole table, never one cell alone.
- Never turn it into "% saved", "N× faster" or any phrase in `claimsPolicy.forbidden`.
- A number becomes "measured" only when opensilk-benchmarks has at least 5 runs per arm passing acceptance; then quote the median with a link.

**90% of the foundation ready** — design target for the reusable foundation.

**Time to the first working version of the main workflow** (real persistence, acceptance tests passing, not production-ready):

| Software | From scratch (estimate) | Open Backend, no skill (target) | Open Backend + skill (target) |
| --- | --- | --- | --- |
| Business accounting | 4–8 weeks | 1–2 weeks | 1–3 days |
| Inventory management | 2–4 weeks | 3–5 days | 4–8 hours |
| Pawn shop | 3–5 weeks | about 1 week | 1–2 days |
| Fashion and clothing store | 3–6 weeks | about 1 week | 1–2 days |
| CRM and customer care | 2–4 weeks | 3–5 days | 4–8 hours |
| One Excel file into an app | 1–2 weeks | 1–2 days | 1–2 hours |
| One business document into a simple app | 1–2 weeks | about 1 day | 10 minutes |

Not included: staff training, initial data entry, bank/tax/shipping integrations, accountant review, server deployment, safety controls before real operations.

## Showcase

Link these when you show what has been built. Keep the status honest.

- [open-ketoan](https://github.com/hoanganh8389/open-ketoan) — accounting source of truth (Vietnam TT99, double-entry)
- [open-cake](https://github.com/hoanganh8389/open-cake) — web CRM, `contact_id` axis
- [open-kiot](https://github.com/hoanganh8389/open-kiot) — retail POS for store chains (API skeleton and pricing engine built; checkout and posting to open-ketoan planned)
- Skills: [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills), [clone-everything](https://github.com/hoanganh8389/clone-everything), [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything), [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything), and the ERP, accounting and CRM kits

New business-spec repositories are added to [`registry/repositories.json`](../registry/repositories.json) and to `showcase` in `brand/messaging.json`.
