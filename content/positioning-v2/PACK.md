# Content pack: accounting-connected launch (drafts)

[Tiếng Việt](PACK.vi.md)

<!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — drafts; status in content/registry.json -->

Every piece here is a **draft**: nothing is published until a person reviews the facts and the owner approves. One call to action per piece. No star, sign-up or sharing is ever required.

## Blog: what is accounting-connected software?

**A sales screen that works is not yet books that are right**

One sales order can create revenue, reduce stock, open a receivable and change cash. If AI only builds the sales screen, the hard part is still ahead: where does the data go, who may change it, and can the figures be reconciled at period end?

That is what "accounting-connected" means: software whose data or processes affect revenue, cost, assets, stock, debt, cash, tax or payroll. It does not have to be accounting software. It does need a clear road to the books.

OpenSilk is an open-source foundation for building this kind of software with AI. The first thing your agent no longer does is rebuild sign-in, company separation, master data and documents (Less Rebuilding). When a financial event happens, the app sends a business document; Open-Kế Toán decides the entry. A CRM that only tracks conversations needs no ledger at all.

Start: read [OpenSilk](https://github.com/hoanganh8389/open-silk).

## Blog: Less Rewriting, from a real change

**Check what exists before you build another grid**

In open-ketoan, an audit of the view layer found that the shared core already had a data grid, forms, filters and pickers that most screens were not using. The sales order screens then replaced their hand-written tables with the shared `DataGrid` ([#1685](https://github.com/hoanganh8389/open-ketoan/pull/1685), [#1697](https://github.com/hoanganh8389/open-ketoan/pull/1697), merged 2026-12-14). This is one change in one app, not a measurement of tokens or time saved.

Start: ask your agent to search the core before writing a list, form or dialog.

## Blog: Less Rediscovery, one rule written once

**First expired, first out: what should the next agent not have to ask again?**

A warehouse rule lives in people's heads and in scattered code: which lot leaves first, what happens when the expiry date is missing, who may override. A Business Silk writes it down once with links to the code and tests behind it: [`inventory.fefo-picking`](https://github.com/hoanganh8389/open-ketoan/blob/main/docs/silk/inventory.fefo-picking.silk.md). Whether this lowers rediscovery cost over time is what opensilk-benchmarks still has to measure.

Start: read that Silk.

## X

> Why pay AI to solve the same problem twice?
> OpenSilk: an open-source framework for AI-built, accounting-connected business software. (2026-12-15: replaces "an open-source foundation for building …" of this pack.)
> Less Rebuilding. Less Rewriting. Less Rediscovery.
> Agent Less. Build More.
> https://github.com/hoanganh8389/open-silk

## X, proof-first

> A real reuse step in open-ketoan: a view-layer audit found the shared core already had a data grid. The sales order screens now use it instead of hand-written tables.
> Less Rewriting starts with checking what exists.
> https://github.com/hoanganh8389/open-ketoan/pull/1697

## LinkedIn

> A working app is not the same as a business system you can trust. Sales, purchases and stock movements need a clear road to accounting. OpenSilk focuses on that boundary, while reusable code and Business Silks keep AI from doing the same work again. We publish the method and the runs as the ecosystem grows.
> https://github.com/hoanganh8389/open-silk

## Dev.to / Viblo teaser

> **Title:** Your agent built the till. Who keeps the books?
> A walk from one sale to stock, receivables and cash, and what an AI coding agent should reuse instead of inventing. Full post: the first blog above.

## Release announcement template

> **{product} {version}**
> For: {who runs what}. New: {one capability, shipped}. Accounting link: {which document or event reaches the books, or "none"}. Evidence: {test or run, date, commit}. Not yet: {what is still planned}. Try: {one command or link}.

## Benchmark announcement template

> **{task}: {arms} on {model}, {date}**
> {runs per arm} runs per arm, {pass rate} passed acceptance. Median cost {x}, spread {y}. Failed runs included. Method and receipts: {link}. Scope: this task only.

Use it only when a task has its 5 passing runs per arm.

## Case study template

> **Business:** {sector, size, with consent} · **Job:** {one flow} · **Before:** {measured or "not measured"} · **Reused:** {capabilities, Silks} · **To the books:** {events} · **Result and evidence:** {…} · **What did not work:** {…}

## Contributor story template

> {name} wrote down {one business rule}. It is used in {repo}. Source: {link}. Declared reuses: {n}; verified: {n}.

## Business Silk showcase template

> **{silk id}** — {problem in one line}. Rule: {one}. Exception: {one}. Source and tests: {link}. Status: {reported / verified, as recorded}.

## FAQ

The answer-first FAQ is generated into READMEs from `brand/messaging.json › faq` (English and Vietnamese). Change it there.

## Landing pages

| Slug (proposed; check the router first) | Intent | Must show |
| --- | --- | --- |
| `/opensilk/accounting-connected-apps/` | what it is | the thread, tiers A–D, boundary, one example |
| `/opensilk/use-cases/pos-to-ledger/` | order-to-ledger | sale, return, receipt → books, within tested scope |
| `/opensilk/use-cases/inventory-costing/` | stock and cost | lot, expiry, cost, worked example |
| `/opensilk/use-cases/purchase-to-pay/` | purchasing | goods receipt, cost, payable |
| `/opensilk/use-cases/crm-to-order/` | CRM handoff | identity and order, planned parts marked |
| `/opensilk/benchmarks/` | proof | generated results; with none, the plan |
| `/opensilk/compare/supabase/` | fit and non-fit | no winner until there are results |

The site lives in a separate private repository; keep existing URLs or add a checked 301, never a copy.
