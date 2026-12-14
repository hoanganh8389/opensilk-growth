# OpenSilk positioning: vision, mission, values and numbers

[Tiếng Việt](POSITIONING.vi.md)

This is the canonical **marketing and communication direction** for OpenSilk and every Bizcity Open product. Posts, landing pages, README intros, release notes and talks quote this page. The machine-readable copy is [`brand/messaging.json`](../brand/messaging.json) (`positioning`, `timeTargets`, `showcase`, `claimsPolicy`); change it there and here in the same pull request.

## Who owns which direction

| Direction | Repository | Holds |
| --- | --- | --- |
| **Marketing, communication, content** | [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) (this repo) | Vision, mission, values, value statement, keywords, claims policy, published numbers, showcase |
| **Technical** | [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform) | Standards, contract schemas, conformance checks, Lean Dual Trust canon |
| **Proof** | [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Reproducible runs behind any measured number |

A product repo does not invent its own vision or numbers: it links here for the message and to bizcity-platform for the technical rules.

<!-- [2026-12-08 08:19 PM Johnny Chu - Chu Hoàng Anh] RED-THREAD --> **Why it matters (the red thread):** [RED-THREAD](RED-THREAD.md) — "Correct books. Your own data.", the sourced pain map of accounting software, and the roles: OpenSilk is the foundation, open-ketoan is where Dual Trust becomes real.

## Market position: accounting-connected business software <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus -->

> **The default foundation for building accounting-connected business software with AI.**

That sentence is the positioning we aim for, not a statement that the market has chosen us. Public introductions say what exists today: **An open-source foundation for building accounting-connected business software with AI.** OpenSilk is not a framework for every kind of software.

**Message hierarchy**, always in this order: market position → Agent Less → three Less → Dual Trust → Business Silks → public evidence → Zero Friction.

**Accounting-connected** means software whose data or processes affect revenue, cost, assets, stock, debt, cash, tax, payroll or the documents behind the books, directly through a contract or indirectly through a controlled source and a recording step. It does not mean every app is accounting software, or that every app posts to a ledger.

| Tier | Scope | Examples | Rule |
| --- | --- | --- | --- |
| **A. Accounting core** | posting, reconciliation, books | ledger, AR/AP, stock cost, period close | only Open-Kế Toán posts journal entries in this architecture; a person with authority sets the policy |
| **B. Operational finance** | creates money, stock or obligations | POS, sales, purchasing, stock, production, assets, payroll | standard documents and events, idempotency, scoped access, reconciliation |
| **C. Accounting-adjacent** | upstream of the books | CRM, contracts, approvals, procurement, HR | no forced ledger posting; name the trigger that creates a financial event |
| **D. General tooling** | no financial link | landing pages, notes, prototypes | AgentLess and the Anything skills may help; never force OpenSilk or promise an accounting benefit |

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
| **Less Rebuilding** | Foundation | OpenSilk Framework | open-silk |
| **Less Rewriting** | Code and capabilities | Open Library | the owning repo, indexed in bizcity-platform |
| **Less Rediscovery** | Business knowledge | Silk Thread | the business repo |

- **The order of a public page:** strong point → three Less → Business Silks → quick start → proof → business applications → Dual Trust and faster verification → capabilities → architecture → contributing → vision.
- Dual Trust, the test runner, UAR, UIF, documents, views and the rest are **support**: they never sit beside the three Less as equal headlines.
- **Not "Less Discovery":** finding something new is valuable; Rediscovery is finding it again.
- **Business Silks:** counts come from [`registry/silk-inventory.json`](../registry/silk-inventory.json) (`node automation/silk-inventory/run.mjs`). "Thousands" is a **target** and the same line says so; functions, tests and files are not Silks.
- **Compounding:** that rediscovery cost falls round after round is a hypothesis until opensilk-benchmarks measures it.
- AgentLess is the way in, never a gate: no framework, account, star or share is required for a first result.

Machine copy: `brand/messaging.json › agentLess`.

## Vision, mission, thesis, North Star (owner-confirmed 2026-12-05; vision updated 2026-12-06)

Machine copy: top-level `vision`, `mission`, `thesis`, `northStar`, `maxim` in `brand/messaging.json`. The full agent-centric strategy behind them is in [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).

- **Vision:** Anyone can build and own trustworthy software with AI.
- **Mission:** Democratize ownership of technology, data and business operations, so people and AI can build, use, replace and upgrade applications independently as one continuous, trusted, self-owned system.
- **Thesis:** The agent orchestrates. Context is the asset. Software is the tool. People set the goals, the policies and the invariants that matter.
- **North Star:** Time and cost to turn a business intent into a correct, safe, verifiable and maintainable result, not lines of code generated. Metrics and targets: [scoreboard](../reports/scoreboard.md).
- **Maxim:** Don't rebuild the foundation. Build the business. Build trust into every step. Make every verified outcome a reusable asset.

## Retail Leadership North Star (owner decision 2026-12-09) <!-- [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP -->

A second tier under the platform North Star above, which stays as it is. Machine copy: `brand/messaging.json › retailLeadership`; playbook, proof tiers and allowed sentences: [RETAIL-LEADERSHIP](RETAIL-LEADERSHIP.md).

- **Positioning:** Bizcity Open aims to be Vietnam's first-choice open-source ecosystem for retail-chain setup, automation, optimization, standardization and systemization, with zero software license fees for its open-source components and a scale target of 100,000 orders per day.
- **Three pillars:** (1) among the top in Vietnam: rank 2 of 7 in the surveyed set by total GitHub stars of open-source retail/accounting repositories, 2026-12-09 ([reports/retail-star-ranking](https://github.com/hoanganh8389/opensilk-growth/tree/main/reports/retail-star-ranking)); (2) first-choice positioning, zero applicable license fees, 100,000 orders per day (target, not measured); (3) implementation experience at chains in the top three of their sector (owner-reported until case files are reviewed).
- **Rule:** star rank, first-choice positioning, license fees, customer cases and the 100k target are five separate claims; one never proves another. OpenSilk stays multi-sector; repos outside retail do not carry the 100k line.

## Category and core point <!-- [2026-12-07 11:34 AM Johnny Chu - Chu Hoàng Anh] TRUST-FIRST --> <!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected business software is the market focus -->

- Category: **An open-source, AI-native foundation for accounting-connected business software.** (Replaces "The Trust-First AI-Native Business Application Framework" of 2026-12-07.)
- Why: **Correct books. Your own data.** ([RED-THREAD](RED-THREAD.md))
- Supporting target: **Start with 90% done** is a design target for the reusable foundation, not the headline and not a saving.
- **Core point:** AI does not need to rebuild the foundation. People do not need to become technical experts. Both focus on the business, using ready-made skills: **Clone Everything**, **Excel to Anything**, **Screenshot to Anything**.
- **Show the value in seconds:** the open-silk README shows the capabilities with their real status and the two sides of Dual Trust (generated `capabilities` block). Never present a planned capability as shipped.

## Value statement

- One-liner: **Why pay AI to solve the same problem twice?**
- Strong point: **Agent Less. Build More.** — Less Rebuilding. Less Rewriting. Less Rediscovery.
- Market line: **An open-source foundation for building accounting-connected business software with AI.** · red thread: **Correct books. Your own data.**
- Campaign line for developers (supporting, a target): **Start with 90% done. Just add your business document.**
- Product line: **One business document. One business application.**
- Campaign: **Vibe Anything. Build with Trust.**
- Closing: **The more we build, the less we need to build again.**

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

| Software | From scratch (estimate) | OpenSilk, no skill (target) | OpenSilk + skill (target) |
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
