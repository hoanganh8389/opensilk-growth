# Retail content plan: 12 weeks

[Tiếng Việt](CONTENT-PLAN.vi.md) · Source of claims: [RETAIL-LEADERSHIP](../../docs/RETAIL-LEADERSHIP.md) · Status: **draft; publishing needs owner approval**

<!-- [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D — PR D: content plan for the retail leadership positioning. Every piece passes the claim gate (test/retail-content.test.mjs). -->

Goal: build trust in Johnny Chu (Chu Hoàng Anh), retail accounting system setup expert, and in Bizcity Open as an open-source option for retail chains. Every piece comes back to the red thread: **correct books, your own data**.

## Who reads, and what they need

| Audience | They care about | Speak in |
| --- | --- | --- |
| Chain owners, investors | Control, growth without chaos, owning the system | Business results, risk, cost |
| CFOs, chief accountants | Correct cost of goods, reconciliation, period close | Accounting terms, never internal jargon |
| Operations leaders | Stores, stock, returns, channels | Flows and checklists |
| E-commerce operators | Marketplace and COD reconciliation | Order-to-ledger, cash timing |
| Setup experts, developers | Method, reuse, code | Commands, specs, tests |

## Six pillars and the proof each needs

| Pillar | Example topic | Proof required |
| --- | --- | --- |
| System setup mastery | What to standardize first when a chain goes from POS to ledger | Diagram, setup checklist, business spec |
| Accounting correctness | Why revenue is right and cost of goods is still wrong | Test cases, worked example |
| High-volume engineering | What a 100,000 orders per day benchmark must measure (a target, not yet measured) | Method, run, latency, reconciliation, failures |
| Business autonomy | Change your POS, keep your books and data | Integration contract, export, migration demo |
| Case studies | From one store to a chain | Case file with publication approval |
| Expert and community | Master the business before using AI | Playbook, skill, exercise |

## Calendar

| Week | Piece | Audience | Pillar | Keyword cluster | Channel | Ready when |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Setting up a retail chain from POS to ledger: the first ten things to standardize | Owners, operations | Setup | `retail-accounting-setup` | bizcity.vn, Facebook groups | [Pilot checklist](PILOT-CHECKLIST.md) reviewed |
| 2 | Revenue is right, cost of goods is wrong: five causes in chains | CFOs, accountants | Correctness | `retail-accounting-automation` | bizcity.vn, accountant groups | Worked example checked by an accountant |
| 3 | One order, five postings: order-to-ledger explained | Accountants, developers | Correctness | `order-to-ledger` | Viblo, dev.to | Example runs on open-ketoan |
| 4 | Change your POS, keep your books | Owners, CFOs | Autonomy | `open-retail-accounting-vn` | bizcity.vn | Export / migration demo recorded |
| 5 | Reconciling stores, marketplaces and COD without spreadsheets | E-commerce, accountants | Correctness | `retail-accounting-automation` | bizcity.vn, e-commerce groups | Reconciliation example |
| 6 | What a 100,000 orders per day benchmark must measure (target, not yet measured) | CFOs, developers | High volume | `high-volume-retail` | bizcity.vn, Viblo | Method from §4 of the playbook |
| 7 | Interview: Johnny Chu (Chu Hoàng Anh) on retail setup method | Owners, experts | Expert | `retail-accounting-setup` | Video, podcast | Owner approves questions |
| 8 | Household businesses leaving the lump-sum tax: books straight from the till | Household businesses | Autonomy | `accounting` | Facebook groups, Zalo OA | [RED-THREAD](../../docs/RED-THREAD.md) P2 sources current |
| 9 | Case study 1 | Owners, CFOs | Cases | `retail-accounting-setup` | bizcity.vn | A case reaches `publication_approved`; otherwise publish the pilot checklist walkthrough |
| 10 | Zero license fees is not zero cost: what an open retail system really costs | Owners, CFOs | Autonomy | `open-retail-accounting-vn` | bizcity.vn | [License report](../../reports/license-scope.md) current; hosting and services priced separately |
| 11 | How we count GitHub stars for retail and accounting projects | Developers, press | Expert | `open-retail-accounting-vn` | GitHub, Viblo | Cohort reviewed; otherwise publish the method only, no rank |
| 12 | Twelve weeks in numbers: the retail scoreboard | All | All | — | bizcity.vn, GitHub | [Retail scoreboard](../../reports/retail-scoreboard.md) updated; unknown stays unknown |

## Rules for every piece

- One keyword cluster per piece; its phrase in the title or first paragraph. No stuffing.
- Use each pillar's `publicForm` from `brand/messaging.json › retailLeadership` until its evidence exists. The star rank is published for the surveyed set (2026-12-09): quote it with its scope, "surveyed set", the date and the reports/retail-star-ranking link, and refresh it within 90 days.
- No client name, sector rank or figure without a case file approved for publication.
- Vietnamese is written natively, not translated. Accountant-facing text uses accounting terms.
- Run the red-thread test (RED-THREAD §7) and the claim gate before asking for approval; log each placement in `reports/seeding.md`.

## Flywheel

Real deployment → business spec → tests → evidence → case study → skill or playbook → new client → next deployment. Building the capability comes first; content reports it.
