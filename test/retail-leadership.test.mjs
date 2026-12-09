// [2026-12-09 10:24 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP — the strategic memory stays loadable, honest about status and the same in EN and VI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadMessaging } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const m = loadMessaging();
const rl = m.retailLeadership;
// Statuses that state something as true: they need evidence.
const PROVEN = new Set(['evidence_reviewed', 'publication_approved', 'achieved', 'verified']);
// Scale figures in a text (>= 10), separators removed: "100.000" and "100,000" are the same number.
// Small numbers are left out: VI writes "số 1", "0 đồng" where EN writes "first-choice", "zero".
const numbers = (s) => new Set((s.match(/\d[\d.,]*\d|\d/g) ?? []).map((n) => n.replace(/[.,]/g, '')).filter((n) => Number(n) >= 10));

test('retailLeadership is present and keeps the platform North Star', () => {
  assert.ok(rl, 'brand/messaging.json › retailLeadership');
  assert.match(rl.decisionDate, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Number.isInteger(rl.version) && rl.version >= 2);
  assert.equal(rl.marketPriority, 'VN');
  assert.match(m.northStar, /^Time and cost to turn a business intent/, 'platform North Star unchanged');
  for (const lang of ['en', 'vi']) for (const k of ['positioning', 'ambition', 'qualifier', 'campaignLine', 'message', 'pillars']) assert.ok(rl[lang]?.[k], `${lang}.${k}`);
});

test('targets and owner reports are not presented as proven', () => {
  assert.equal(rl.targets.ordersPerDay.value, 100000);
  assert.equal(rl.targets.ordersPerDay.status, 'target');
  assert.equal(rl.targets.firstChoice.status, 'strategic_positioning');
  const records = [...Object.values(rl.targets), ...Object.values(rl.differentiators), ...rl.en.pillars, ...rl.vi.pillars];
  for (const r of records) {
    if (!PROVEN.has(r.status)) continue;
    const refs = [r.evidenceRef, ...(r.caseEvidenceRefs ?? [])].filter(Boolean);
    assert.ok(refs.length, `status ${r.status} needs an evidence ref`);
  }
  assert.match(rl.en.qualifier, /target/i);
  assert.match(rl.vi.qualifier, /mục tiêu/i);
  for (const p of [...rl.en.pillars, ...rl.vi.pillars]) assert.ok(p.publicForm, `${p.id}: publicForm`);
  for (const p of rl.en.pillars.filter((x) => x.status === 'target')) assert.match(p.publicForm, /target/i, p.id);
  for (const p of rl.vi.pillars.filter((x) => x.status === 'target')) assert.match(p.publicForm, /mục tiêu/i, p.id);
});

test('EN and VI agree on pillars, statuses and numbers', () => {
  assert.deepEqual(rl.en.pillars.map((p) => [p.id, p.status]), rl.vi.pillars.map((p) => [p.id, p.status]));
  for (const k of ['ambition', 'qualifier']) assert.deepEqual([...numbers(rl.en[k])].sort(), [...numbers(rl.vi[k])].sort(), k);
  assert.deepEqual([...numbers(rl.en.message.join(' '))].sort(), [...numbers(rl.vi.message.join(' '))].sort(), 'message');
  rl.en.pillars.forEach((p, i) => {
    const v = rl.vi.pillars[i];
    assert.deepEqual([...numbers(p.publicForm)].sort(), [...numbers(v.publicForm)].sort(), `${p.id}.publicForm`);
    assert.deepEqual((p.stats ?? []).map((s) => [...numbers(s[0])]), (v.stats ?? []).map((s) => [...numbers(s[0])]), `${p.id}.stats`);
  });
});

test('the playbook exists in both languages, is linked and passes the claims audit', () => {
  const en = read('docs/RETAIL-LEADERSHIP.md');
  const vi = read('docs/RETAIL-LEADERSHIP.vi.md');
  assert.ok(en.includes('RETAIL-LEADERSHIP.vi.md') && vi.includes('RETAIL-LEADERSHIP.md'), 'language switch');
  for (const t of [en, vi]) assert.ok(t.includes(rl.decisionDate), 'decision date');
  assert.ok(en.includes('100,000') && vi.includes('100.000'));
  for (const [p, t] of [['docs/RETAIL-LEADERSHIP.md', en], ['docs/RETAIL-LEADERSHIP.vi.md', vi]]) assert.deepEqual(checkClaims(p, t, m), [], p);
  for (const p of ['docs/POSITIONING.md', 'docs/STRATEGY.md', 'docs/RED-THREAD.md']) assert.ok(read(p).includes('RETAIL-LEADERSHIP.md'), `${p} links the playbook`);
  for (const p of ['docs/POSITIONING.vi.md', 'docs/STRATEGY.vi.md', 'docs/RED-THREAD.vi.md']) assert.ok(read(p).includes('RETAIL-LEADERSHIP.vi.md'), `${p} links the playbook`);
  assert.ok(read(rl.page), 'retailLeadership.page resolves');
});

test('agents load the strategic memory', () => {
  const agents = read('AGENTS.md');
  assert.ok(agents.includes('retailLeadership') && agents.includes('docs/RETAIL-LEADERSHIP.md'));
  assert.match(read('CLAUDE.md'), /@AGENTS\.md/);
});
