// [2026-12-10 12:20 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-EVIDENCE — throughput evidence references (docs/RETAIL-LEADERSHIP.md §4).
// Two checks, both pure: checkEvidence(file) keeps each record honest (shape, counts, tier rules, no personal data);
// checkOrdersTarget(ordersPerDay, records) keeps retailLeadership.targets.ordersPerDay at "target" until a matching record proves it.
// Shape rules of schema/retail-evidence.schema.json live here in code (no schema library), like automation/lib/geo.mjs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './core.mjs';

export const loadEvidence = (root = ROOT) => JSON.parse(readFileSync(join(root, 'registry', 'retail-evidence.json'), 'utf8'));

const REQUIRED = ['evidenceId', 'tier', 'sourceRepo', 'commit', 'runId', 'date', 'scope', 'environment', 'methodologyVersion', 'window', 'orders', 'result', 'artifactUrl'];
const ALLOWED = new Set([...REQUIRED, 'component', 'dataset', 'latencyMs', 'backlog', 'reviewer', 'publicationApproval']);
const COUNTS = ['attempted', 'accepted', 'completed', 'failed', 'quarantined'];
const TIERS = ['T0', 'T1', 'T2', 'T3', 'T4'];
const PROVEN = new Set(['achieved', 'evidence_reviewed', 'publication_approved', 'verified']);
const tierN = (t) => TIERS.indexOf(t);
// A public registry never carries an e-mail address or a Vietnamese phone number.
const PERSONAL = /[\w.+-]+@[\w-]+\.[\w.]+|(?<![\w-])(\+84|0)[35789]\d{8}(?!\w)/;

export function checkEvidence(file) {
  const errs = [];
  if (file?.schema !== 'opensilk_retail_evidence@1') errs.push('schema must be opensilk_retail_evidence@1');
  const seen = new Set();
  for (const r of file?.records ?? []) {
    const id = r.evidenceId ?? '(no evidenceId)';
    const e = (msg) => errs.push(`${id}: ${msg}`);
    for (const k of REQUIRED) if (r[k] == null) e(`${k} is required`);
    for (const k of Object.keys(r)) if (!ALLOWED.has(k)) e(`unknown field "${k}" (schema/retail-evidence.schema.json)`);
    if (seen.has(id)) e('duplicate evidenceId');
    seen.add(id);
    if (r.evidenceId && !/^ev-[a-z0-9-]+$/.test(r.evidenceId)) e('evidenceId must look like ev-<slug>');
    if (r.tier && (tierN(r.tier) < 1)) e(`tier ${r.tier} is not an evidence tier (T1–T4; T0 means no evidence)`);
    if (r.commit && !/^[0-9a-f]{7,40}$/.test(r.commit)) e('commit must be a git SHA');
    if (r.artifactUrl && !/^https:\/\//.test(r.artifactUrl)) e('artifactUrl must be an https link to the run');
    if (r.result && !['pass', 'fail'].includes(r.result)) e('result is pass or fail');
    // One component (T1) is named; a whole-flow run (T2+) is not a component.
    if (r.tier === 'T1' && !r.component) e('T1 needs component: the one component measured');
    if (tierN(r.tier) >= 2 && r.component) e(`${r.tier} is end-to-end: drop component, or file it as T1`);
    if (tierN(r.tier) >= 2 && !r.reviewer) e(`${r.tier} needs a reviewer`);
    if (tierN(r.tier) >= 3 && !(r.publicationApproval?.by && r.publicationApproval?.date)) e(`${r.tier} (pilot / production data) needs publicationApproval { by, date }`);
    const w = r.window ?? {};
    if (r.window && (!(w.hours > 0) || !w.timezone || !w.start)) e('window needs start, hours > 0 and timezone');
    const o = r.orders ?? {};
    if (r.orders) {
      for (const k of COUNTS) if (!Number.isInteger(o[k]) || o[k] < 0) e(`orders.${k} must be a whole number ≥ 0`);
      if (o.accepted > o.attempted) e('orders.accepted > attempted');
      if (o.completed > o.accepted) e('orders.completed > accepted');
      if (o.completed + o.failed + o.quarantined > o.attempted) e('completed + failed + quarantined > attempted: an order is counted once');
      if (r.result === 'pass' && o.reconciliationUnexplained > 0) e('a pass with unexplained reconciliation differences is not a pass');
    }
    const strings = JSON.stringify({ ...r, commit: undefined });
    if (PERSONAL.test(strings)) e('personal data (e-mail or phone number) in a public record');
  }
  return errs;
}

// ordersPerDay = retailLeadership.targets.ordersPerDay. A status above "target" needs a passing, reviewed T2+ record
// of at least 24 hours whose completed orders per 24 hours reach the value; the tiers must agree.
export function checkOrdersTarget(o, records = []) {
  const errs = [];
  if (!o) return errs;
  const rec = o.evidenceRef ? records.find((r) => r.evidenceId === o.evidenceRef) : null;
  if (o.evidenceRef && !rec) errs.push(`ordersPerDay.evidenceRef ${o.evidenceRef} is not in registry/retail-evidence.json`);
  if (!o.evidenceRef && o.evidenceTier && o.evidenceTier !== 'T0') errs.push(`ordersPerDay.evidenceTier ${o.evidenceTier} without an evidenceRef: no evidence means T0`);
  if (rec && rec.tier !== o.evidenceTier) errs.push(`ordersPerDay.evidenceTier ${o.evidenceTier} ≠ record tier ${rec.tier}`);
  if (!PROVEN.has(o.status)) return errs;
  if (!rec) { errs.push(`ordersPerDay.status ${o.status} needs an evidenceRef to a record`); return errs; }
  if (rec.result !== 'pass') errs.push(`${rec.evidenceId}: a ${rec.result} run never proves the target`);
  if (tierN(rec.tier) < 2) errs.push(`${rec.evidenceId}: ${rec.tier} is one component; only end-to-end evidence (T2+) proves orders per day`);
  if (!(rec.window?.hours >= 24)) errs.push(`${rec.evidenceId}: a ${rec.window?.hours ?? '?'}-hour window is never extrapolated to a day`);
  const perDay = rec.window?.hours >= 24 ? Math.floor(rec.orders.completed / (rec.window.hours / 24)) : 0;
  if (perDay < o.value) errs.push(`${rec.evidenceId}: ${perDay} completed orders per 24 h < ${o.value}`);
  if (['publication_approved', 'verified'].includes(o.status) && tierN(rec.tier) >= 3 && !rec.publicationApproval) errs.push(`${rec.evidenceId}: no publicationApproval`);
  return errs;
}
