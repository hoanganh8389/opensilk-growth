// [2026-12-30 09:30 PM Johnny Chu - Chu Hoàng Anh] UJS-1 — the User Journey Scoreboard cannot be raised without evidence, and the reports match the registry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadUserJourney, checkUserJourney, summarize, outputs } from '../automation/user-journey/run.mjs';

const broken = (change) => { const s = loadUserJourney(); change(s); return checkUserJourney(s).join('\n'); };

test('registry is valid and the three reports are up to date', () => {
  const s = loadUserJourney();
  assert.deepEqual(checkUserJourney(s), []);
  for (const [file, want] of Object.entries(outputs(s))) assert.equal(readFileSync(new URL(`../reports/${file}`, import.meta.url), 'utf8'), want, file);
});

test('a score cannot rise on the same evidence, reach 5 by reading a page, or stand without evidence', () => {
  const add = (x) => (s) => s.criteria[0].scores.push({ ...s.criteria[0].scores.at(-1), as_of: '2099-01-01', ...x });
  assert.match(broken(add({ score: 4 })), /new evidence/);
  assert.match(broken(add({ score: 5, evidence: ['x'] })), /5 needs/);
  assert.match(broken(add({ evidence: [] })), /needs seen_vi and evidence/);
  assert.equal(broken(add({ score: 4, evidence: ['x'] })), '');
});

test('unknown is not zero, and one open gate blocks the release at any score', () => {
  const s = loadUserJourney();
  s.criteria[0].scores.at(-1).score = null;
  assert.equal(summarize(s).total.known, 19);
  for (const c of s.criteria) c.scores.at(-1).score = 5;
  for (const g of s.gates) g.status = 'pass';
  assert.equal(summarize(s).release.ready, true);
  s.gates[0].status = 'not_run';
  assert.equal(summarize(s).release.ready, false);
});

test('work, tests and KPI cannot be marked done or measured without proof', () => {
  assert.match(broken((s) => { s.work[1].status = 'done'; }), /done needs a PR/);
  assert.match(broken((s) => { s.tests[0].status = 'pass'; }), /T01/);
  assert.match(broken((s) => { s.kpi[0].value = 10; }), /kpi landing/);
});
