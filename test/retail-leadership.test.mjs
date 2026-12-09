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

// [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B — entities, keywords and the retail GEO suite (PR B).
test('entities: Bizcity Open and Johnny Chu are their own entities, Bizcity is not doubled', async () => {
  const { loadEntities, entityIndex } = await import('../automation/lib/geo.mjs');
  const idx = entityIndex(loadEntities());
  assert.equal(idx.get('bizcity open').id, 'bizcity-open');
  assert.equal(idx.get('bizcity').id, 'bizcity');
  assert.equal(idx.get('chu hoàng anh').id, 'johnny-chu');
  // Entity descriptions say what is shipped; a scale figure is labelled as a target.
  for (const e of loadEntities().entities) {
    if (/100[.,]000/.test(e.description.en)) assert.match(e.description.en, /target/i, e.id);
    if (/100[.,]000/.test(e.description.vi)) assert.match(e.description.vi, /mục tiêu/i, e.id);
  }
});

test('retail keyword clusters target repos by role, never the general framework', async () => {
  const { loadKeywords } = await import('../automation/lib/core.mjs');
  const retail = loadKeywords().clusters.filter((c) => ['retail-accounting-setup', 'retail-accounting-automation', 'order-to-ledger', 'high-volume-retail', 'open-retail-accounting-vn'].includes(c.id));
  assert.equal(retail.length, 5);
  for (const c of retail) for (const t of ['open-silk', 'opensilk-skills', 'open-cake', 'opensilk-crm-kit']) assert.ok(!c.targets.includes(t), `${c.id} must not target ${t}`);
  for (const c of retail) for (const p of [c.primary, ...c.supporting]) if (/100[.,]000/.test(p)) assert.match(p, /target|mục tiêu/i, p);
});

test('retail GEO suite: versioned, separate from the core 50, non-brand stays non-brand', async () => {
  const { loadPrompts, checkPrompts, extraSuites } = await import('../automation/lib/geo-prompts.mjs');
  const suite = loadPrompts();
  assert.deepEqual(checkPrompts(suite), []);
  const retail = Object.fromEntries(extraSuites(suite)).retail;
  assert.ok(retail && retail.version >= 1 && retail.since);
  assert.equal(retail.nonBrand.en.length, retail.nonBrand.vi.length, 'EN and VI carry the same number of prompts');
  const branded = structuredClone(suite);
  branded.suites.retail.nonBrand.vi[0] = { category: 'discovery', text: 'Bizcity Open có tốt không?' };
  assert.ok(checkPrompts(branded).some((p) => p.includes('names a project entity')));
  const unversioned = structuredClone(suite);
  delete unversioned.suites.retail.version;
  assert.ok(checkPrompts(unversioned).some((p) => p.includes('version')));
});

// [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — Johnny Chu (Chu Hoàng Anh) is positioned as the retail accounting system setup expert.
test('expert positioning: one title, EN + VI, tied to the entity, proof stays owner-reported', async () => {
  const { loadEntities } = await import('../automation/lib/geo.mjs');
  const x = rl.expert;
  assert.equal(x.entity, 'johnny-chu');
  assert.equal(x.en.title, 'Retail Accounting System Setup Expert');
  assert.equal(x.vi.title, 'Chuyên gia setup hệ thống kế toán bán lẻ');
  assert.equal(x.en.focus.length, x.vi.focus.length);
  assert.match(x.en.proof, /owner-reported/);
  assert.match(x.vi.proof, /chủ cung cấp/);
  const e = loadEntities().entities.find((y) => y.id === 'johnny-chu');
  assert.deepEqual(e.title, { en: x.en.title, vi: x.vi.title });
  assert.match(e.description.vi, /^Chuyên gia setup hệ thống kế toán bán lẻ/);
  assert.match(read('profile/README.md'), /retail accounting system setup expert/i);
  for (const p of ['docs/RETAIL-LEADERSHIP.md', 'docs/RETAIL-LEADERSHIP.vi.md']) assert.ok(read(p).includes(x.name), p);
});
