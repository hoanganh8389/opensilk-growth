// [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — strategic drift gate: the accounting-connected position, its hierarchy and inline
// claim status stay true in the canonical sources and in every generated block.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadMessaging, loadRegistry, renderBlock } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const m = loadMessaging();
const LANGS = ['en', 'vi'];

test('market position: the owner sentence, the factual description and the fit tiers', () => {
  // [2026-12-15 05:36 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner direction 2026-12-15: the Neuralese framework category; the description qualifies Open Neuralese as a draft.
  // [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner direction 2026-12-19: the category accumulates real-world business expertise; accounting-connected stays.
  // [2026-12-27 10:34 PM Johnny Chu - Chu Hoàng Anh] OBM-1 — owner 2026-12-27: OpenSilk becomes Open Backend; category = experience-driven backend (docs/OPEN-BACKEND-MIGRATION.md).
  assert.equal(m.marketPosition.en.ambition, 'An open-source, self-hostable, experience-driven backend for developers and AI agents.');
  assert.equal(m.brand, 'Open Backend');
  assert.equal(m.oneLiner, 'AI has intelligence. Silks give it experience.');
  assert.equal(m.agentLess.question.en, 'Why pay AI to solve the same problem twice?');
  assert.equal(m.category + '.', m.marketPosition.en.ambition);
  for (const lang of LANGS) assert.match(m.marketPosition[lang].description, /Open Neuralese.*(draft|bản nháp)/, `${lang}: description qualifies the draft`);
  assert.deepEqual(m.marketPosition.fit.map((x) => x.tier), ['A', 'B', 'C', 'D']);
  assert.equal(m.agentLess.tagline, 'Agent Less. Build More.');
  assert.equal(m.tagline, m.agentLess.tagline);
});

test('value and hero blocks state the position and the red thread in both languages', () => {
  for (const lang of LANGS) for (const kind of ['value', 'pitch']) {
    const b = renderBlock(kind, lang, 'open-silk');
    // [2026-12-15 06:30 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner 2026-12-15: the value block leads with the category line; the hero keeps the introduction.
    const lead = kind === 'value' ? (lang === 'vi' ? m.vi.category : m.category) : m.marketPosition[lang].description;
    assert.ok(b.includes(lead), `${kind} ${lang}: position`);
    assert.ok(b.includes(m.redThread[lang].short), `${kind} ${lang}: red thread`);
  }
});

test('90% and "10 minutes" carry their status on the same line in every generated block', () => {
  const status = /target|goal|mục tiêu/i;
  const bad = [];
  for (const repo of loadRegistry().repositories) {
    // [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — owner 2026-12-15: the exact campaign slogans (claimsPolicy.approvedSlogans) carry no footnote; every other 90% / 10 minutes still does.
    // [2026-12-22 02:22 PM Johnny Chu - Chu Hoàng Anh] KSN — owner 2026-12-22: "10 minutes" and "90% done" are declarations; approvedSlogans now lists "10 minutes" / "10 phút" and the start-line forms.
    const approved = m.claimsPolicy.approvedSlogans.lines;
    for (const lang of LANGS) for (const kind of ['campaign', 'value', 'pitch', 'footer', 'ecosystem', 'faq', 'capabilities']) {
      for (const raw of renderBlock(kind, lang, repo.name).split('\n')) {
        const line = approved.reduce((acc, s) => acc.split(s).join(' '), raw.replace(/ alt="[^"]*"/, ''));
        if (/\b90\s?%|\b10[- ](minutes?|phút)/i.test(line) && !status.test(line)) bad.push(`${repo.name} ${kind} ${lang}: ${line}`);
      }
    }
  }
  assert.deepEqual([...new Set(bad.map((x) => x.replace(/^\S+ /, '')))], []);
});

test('superseded headlines are gone from the canonical registries and generated blocks', () => {
  const sources = ['registry/entities.json', 'registry/keywords.json', 'registry/repositories.json'].map(read);
  for (const lang of LANGS) for (const kind of ['value', 'pitch', 'footer', 'faq', 'capabilities', 'ecosystem', 'scoreboard']) sources.push(renderBlock(kind, lang, 'open-silk'));
  for (const old of m.claimsPolicy.superseded.phrases) for (const s of sources) assert.ok(!s.includes(old), old);
  assert.ok(checkClaims('a.md', 'OpenSilk is The Trust-First AI-Native Business Application Framework.', m).some((f) => f.id === 'positioning-superseded' && f.level === 'warn'));
});

test('comparison and correctness guarantees are rejected, in both languages', () => {
  for (const s of ['OpenSilk is faster than Supabase.', 'OpenSilk rẻ hơn Supabase.', 'Guaranteed correct accounting for your shop.', 'OpenSilk đảm bảo đúng kế toán.']) {
    assert.ok(checkClaims('a.md', s, m).some((f) => f.id === 'claims-forbidden'), s);
  }
  assert.deepEqual(checkClaims('a.md', 'Does OpenSilk replace Supabase? Do not claim it is faster than Supabase.', m), []);
});

test('the positioning page leads with the experience hero and keeps the accounting-connected position', () => {
  for (const [file, lang] of [['docs/POSITIONING.md', 'en'], ['docs/POSITIONING.vi.md', 'vi']]) {
    const t = read(file);
    assert.ok(t.includes(m.marketPosition[lang].ambition), `${file}: ambition`);
    // [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — owner 2026-12-19: the experience hero leads, then Silks, then the three Less; the category stays on the page.
    const hero = (lang === 'vi' ? m.silkExperience.vi : m.silkExperience.en).hero;
    assert.ok(t.includes(hero), `${file}: experience hero`);
    assert.ok(t.indexOf(hero) < t.indexOf('Business Silk') && t.indexOf('Business Silk') < t.indexOf('Less Rebuilding'), `${file}: order`);
    assert.ok(t.indexOf(hero) < t.indexOf('KILL SAAS NOW'), `${file}: hero above the campaign`);
  }
});

test('the north-star keyword cluster is accounting-connected', () => {
  const k = JSON.parse(read('registry/keywords.json'));
  assert.deepEqual(k.clusters.filter((c) => c.northStar).map((c) => c.id), ['accounting-connected']);
});
