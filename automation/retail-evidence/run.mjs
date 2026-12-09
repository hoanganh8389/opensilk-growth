#!/usr/bin/env node
// [2026-12-10 12:20 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-EVIDENCE — check throughput evidence references (docs/RETAIL-LEADERSHIP.md §4).
//   node automation/retail-evidence/run.mjs --check     records are well formed; ordersPerDay status matches its evidence
import { loadMessaging } from '../lib/core.mjs';
import { loadEvidence, checkEvidence, checkOrdersTarget } from '../lib/retail-evidence.mjs';

const file = loadEvidence();
const orders = loadMessaging().retailLeadership?.targets?.ordersPerDay;
const errs = [...checkEvidence(file), ...checkOrdersTarget(orders, file.records)];
for (const e of errs) console.error(`ERROR ${e}`);
console.log(errs.length
  ? `retail evidence: ${errs.length} error(s)`
  : `retail evidence: ok (${file.records.length} record(s); ordersPerDay ${orders?.status ?? 'none'}, ${orders?.evidenceTier ?? 'T0'})`);
process.exit(errs.length ? 1 : 0);
