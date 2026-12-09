# Retail case study: template

[Tiếng Việt](CASE-STUDY-TEMPLATE.vi.md) · Catalog: [`registry/retail-cases.json`](../../registry/retail-cases.json) · Rules: [RETAIL-LEADERSHIP §6](../../docs/RETAIL-LEADERSHIP.md)

<!-- [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D — one template for every case; the public catalog holds only what checkCases allows for the case's status. -->

Copy this file, fill it in privately, and add a catalog entry. While a case is `owner_reported` or `evidence_reviewed`, the public catalog holds only the id, sector, period, role, product and status. Client name, figures and sector rank appear only after `publication_approved`, with the client's written permission.

## 1. Catalog entry

| Field | Value | Public before approval? |
| --- | --- | --- |
| `id` | rc-NNN | yes |
| `sector` | e.g. fashion, FMCG, pharmacy, electronics | yes |
| `period` | e.g. 2021–2023 | yes |
| `role` | What Bizcity / Johnny Chu did: setup design, data standardization, integration, training, handover | yes |
| `product` | `predecessor` (the team's earlier solution) or the repository and version used | yes |
| `status` | `owner_reported` → `evidence_reviewed` → `publication_approved` | yes |
| `top3Basis` | In the case file: metric, market, period and source for "top three in its sector" | after review |
| `evidenceRef` | Private reference to contracts, acceptance records, reports | after review |
| `client`, `figures`, `sectorRank` | Only with written permission | **only after approval** |
| `publicationApproval` | Who approved, date, scope of permission | after approval |

## 2. Story (for the published version)

1. **Problem:** the business pain in the client's words (wrong cost of goods, month-end in spreadsheets, stores that do not reconcile).
2. **Context:** sector, number of stores and channels at the time (only what is permitted), systems before.
3. **Scope:** which flows were set up: POS, e-commerce, stock, cost, receivables and payables, ledger, period close.
4. **Design:** master data, chart of accounts, posting rules, reconciliation points, controls.
5. **Results:** before / after with the measurement method and period. No figure without a source.
6. **Evidence:** what backs each result; which parts are verified and which are reported.
7. **Limits:** what was not done, what still depended on people or other systems.
8. **Lessons:** what became a reusable checklist, skill or playbook.

## 3. Before you ask for publication

- [ ] The product field is right: a past deployment by the team is not a deployment of today's repositories.
- [ ] The top-three basis names its metric, market, period and source.
- [ ] Every figure has a source and a date; failures and limits are stated.
- [ ] The text passes the claim gate (`checkClaims`) and the red-thread test.
- [ ] The client approved the exact text, logo use and figures in writing.
