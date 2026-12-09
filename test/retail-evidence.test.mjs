// [2026-12-10 12:20 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-EVIDENCE — the 100,000 orders/day target moves only with matching evidence.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMessaging } from '../automation/lib/core.mjs';
import { loadEvidence, checkEvidence, checkOrdersTarget } from '../automation/lib/retail-evidence.mjs';

const file = { schema: 'opensilk_retail_evidence@1', tiers: ['T1', 'T2', 'T3', 'T4'], records: [] };
const e2e = (patch = {}) => ({
  evidenceId: 'ev-e2e-1', tier: 'T2', sourceRepo: 'opensilk-benchmarks', commit: 'abc1234', runId: 'run-1', date: '2027-01-10',
  scope: 'record, stock, cost, journal, reconciliation', dataset: 'synthetic-retail-v1', environment: '8 vCPU / 32 GB, PostgreSQL 16',
  methodologyVersion: '1.0.0', window: { start: '2027-01-09T00:00:00+07:00', hours: 24, timezone: 'Asia/Ho_Chi_Minh' },
  orders: { attempted: 101000, accepted: 100800, completed: 100500, failed: 200, quarantined: 300, duplicates: 0, reconciliationUnexplained: 0 },
  result: 'pass', artifactUrl: 'https://github.com/hoanganh8389/opensilk-benchmarks/actions/runs/1', reviewer: 'reviewer-a', ...patch });
const target = { value: 100000, status: 'target', evidenceRef: null, evidenceTier: 'T0' };
const achieved = { ...target, status: 'achieved', evidenceRef: 'ev-e2e-1', evidenceTier: 'T2' };

test('the live registry and the live target agree (empty registry, T0 target)', () => {
  const live = loadEvidence();
  assert.deepEqual(checkEvidence(live), []);
  assert.deepEqual(checkOrdersTarget(loadMessaging().retailLeadership.targets.ordersPerDay, live.records), []);
});

test('a well-formed passing 24 h end-to-end run proves the target', () => {
  assert.deepEqual(checkEvidence({ ...file, records: [e2e()] }), []);
  assert.deepEqual(checkOrdersTarget(achieved, [e2e()]), []);
});

test('no evidence, no status change', () => {
  assert.ok(checkOrdersTarget({ ...target, status: 'achieved' }, []).some((x) => /needs an evidenceRef/.test(x)));
  assert.ok(checkOrdersTarget({ ...target, evidenceTier: 'T2' }, []).some((x) => /no evidence means T0/.test(x)));
  assert.ok(checkOrdersTarget({ ...achieved, evidenceRef: 'ev-missing' }, []).some((x) => /not in registry/.test(x)));
});

test('a component, a short window, a failed run or too few orders never prove orders per day', () => {
  const t1 = e2e({ tier: 'T1', component: 'posting API', reviewer: null });
  assert.deepEqual(checkEvidence({ ...file, records: [t1] }), []);
  assert.ok(checkOrdersTarget({ ...achieved, evidenceTier: 'T1' }, [t1]).some((x) => /one component/.test(x)));
  assert.ok(checkOrdersTarget(achieved, [e2e({ window: { start: '2027-01-09T00:00:00+07:00', hours: 1, timezone: 'Asia/Ho_Chi_Minh' } })]).some((x) => /never extrapolated/.test(x)));
  assert.ok(checkOrdersTarget(achieved, [e2e({ result: 'fail' })]).some((x) => /fail run/.test(x)));
  assert.ok(checkOrdersTarget(achieved, [e2e({ window: { start: '2027-01-08T00:00:00+07:00', hours: 48, timezone: 'Asia/Ho_Chi_Minh' } })]).some((x) => /per 24 h < 100000/.test(x)), 'two days of 100,500 is 50,250 a day');
  assert.ok(checkOrdersTarget({ ...achieved, evidenceTier: 'T3' }, [e2e()]).some((x) => /≠ record tier/.test(x)));
});

test('records: counts add up, tiers carry their duties, no personal data', () => {
  const errs = (r) => checkEvidence({ ...file, records: [r] });
  assert.ok(errs(e2e({ orders: { attempted: 10, accepted: 12, completed: 5, failed: 0, quarantined: 0 } })).some((x) => /accepted > attempted/.test(x)));
  assert.ok(errs(e2e({ orders: { attempted: 10, accepted: 10, completed: 9, failed: 2, quarantined: 0 } })).some((x) => /counted once/.test(x)));
  assert.ok(errs(e2e({ orders: { ...e2e().orders, reconciliationUnexplained: 3 } })).some((x) => /not a pass/.test(x)));
  assert.ok(errs(e2e({ tier: 'T1', reviewer: null })).some((x) => /T1 needs component/.test(x)));
  assert.ok(errs(e2e({ component: 'posting API' })).some((x) => /end-to-end/.test(x)));
  assert.ok(errs(e2e({ reviewer: null })).some((x) => /needs a reviewer/.test(x)));
  assert.ok(errs(e2e({ tier: 'T3' })).some((x) => /publicationApproval/.test(x)));
  assert.deepEqual(errs(e2e({ tier: 'T3', publicationApproval: { by: 'owner', date: '2027-02-01' } })), []);
  assert.ok(errs(e2e({ environment: 'contact ops@example.com' })).some((x) => /personal data/.test(x)));
  assert.ok(errs(e2e({ scope: 'call 0912345678' })).some((x) => /personal data/.test(x)));
  assert.ok(errs(e2e({ client: 'Real Chain JSC' })).some((x) => /unknown field/.test(x)));
  assert.ok(errs(e2e({ tier: 'T0' })).some((x) => /not an evidence tier/.test(x)));
  assert.ok(checkEvidence({ ...file, records: [e2e(), e2e()] }).some((x) => /duplicate/.test(x)));
});
