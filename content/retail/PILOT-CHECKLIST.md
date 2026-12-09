# Retail setup pilot: checklist

[Tiếng Việt](PILOT-CHECKLIST.vi.md) · Evidence it produces: [retail scoreboard](../../reports/retail-scoreboard.md) RL02–RL05 · Method: [RETAIL-LEADERSHIP](../../docs/RETAIL-LEADERSHIP.md)

<!-- [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D — a pilot is set up so that it also produces the evidence the scoreboard and the case file need. -->

A pilot sets up one bounded slice of a retail chain (for example two stores and one marketplace for one month) and measures it. Each step lists what to check; it does not promise what any product already does. Agree scope and data permissions before touching real data.

## 0. Scope and permission
- [ ] Stores, channels, period and flows in scope written down and signed.
- [ ] Data owner, where the data lives, who may see it, what may be published (feeds the case file).
- [ ] Acceptance criteria agreed with the chief accountant.

## 1. Master data
- [ ] Products, units, barcodes, price lists, promotions and combos have one source each.
- [ ] Stores, warehouses, cashiers, customers and suppliers have stable codes.
- [ ] Duplicates and missing codes listed and fixed before the first posting.

## 2. Chart of accounts and posting rules
- [ ] Chart of accounts under the applicable Vietnamese accounting regime.
- [ ] One written posting rule per business event: sale, return, cancellation, promotion, combo, gift, stock transfer, stock count.
- [ ] Reviewed by the chief accountant; examples worked by hand.

## 3. Order-to-ledger feed
- [ ] Every order from POS, e-commerce or OMS arrives with a unique business order id.
- [ ] Retries and duplicates do not post twice; lost events are detectable.
- [ ] Orders that cannot post go to a visible queue (quarantine), never disappear.

## 4. Stock and cost of goods
- [ ] Costing method agreed and applied per warehouse.
- [ ] Returns and transfers move cost correctly.
- [ ] Stock count differences post with an approved reason.

## 5. Payments, COD and marketplaces
- [ ] Cash, card, bank transfer, wallet, COD and marketplace settlements each have a reconciliation point.
- [ ] Unsettled COD and marketplace receivables are visible by age.
- [ ] Fees and commissions post from the settlement report, not by hand.

## 6. Period close
- [ ] Close checklist: sales vs ledger, stock vs ledger, cash and bank vs ledger, receivables and payables.
- [ ] Corrections reverse, never delete.
- [ ] The period locks; later changes need an approved reopening.

## 7. Evidence (measured on the whole pilot window, failures included)
- [ ] RL02 automatic posting rate on eligible orders, with the quarantine count.
- [ ] RL03 traceability: every ledger line back to its source order.
- [ ] RL04 unexplained reconciliation differences.
- [ ] RL05 duplicate or lost transactions, source to ledger.
- [ ] Evidence record fields (playbook §4) filled; no personal data in what leaves the client.

## 8. Handover
- [ ] The client holds the code, the data, the deployment and the runbook.
- [ ] The client team ran one close alone.
- [ ] Lessons written back into this checklist and the case file.
