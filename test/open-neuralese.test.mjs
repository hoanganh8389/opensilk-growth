// [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — Open Neuralese is a first-class, honestly qualified entity of OpenSilk:
// canonical copy in both languages, seven asset types in order with a status, the hero and FAQ blocks carry it, and the claims gate refuses
// latent-communication, international-standard and saving claims.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadMessaging, renderBlock } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';

const m = loadMessaging();
const n = m.openNeuralese;
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const TYPES = ['business-silk', 'function', 'framework', 'contract', 'workflow', 'evidence', 'failure-knowledge'];

test('canonical copy: definition, draft status and what it is not, in both languages', () => {
  assert.equal(n.status, 'draft');
  assert.equal(n.standardId, 'open_neuralese@1');
  assert.deepEqual(n.verbs, ['discover', 'understand', 'reuse', 'verify', 'evolve']);
  for (const l of ['en', 'vi']) for (const k of ['definition', 'today', 'notThis', 'whyItMatters', 'claims']) assert.ok(n[l][k], `${l}.${k}`);
  assert.match(n.en.today, /draft/);
  assert.match(n.vi.today, /bản nháp/);
  assert.match(n.en.notThis, /not latent communication/);
  assert.match(n.en.notThis, /not an established international standard/);
  // [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — owner 2026-12-22: Open Library renamed Open BA; key openLibrary kept, old name is formerName
  assert.equal(m.openLibrary.name, 'Open BA');
  assert.equal(m.openLibrary.formerName, 'Open Library');
  assert.equal(m.openLibrary.en.tagline, 'Open-source business analysis library');
});

test('seven asset types, each with a status from the vocabulary; only projected types are implemented', () => {
  assert.deepEqual([...n.assetTypes.map((x) => x.id)].sort(), [...TYPES].sort());
  for (const x of n.assetTypes) assert.ok(n.statusVocabulary[x.status], `${x.id}: ${x.status}`);
  const implemented = n.assetTypes.filter((x) => x.status === 'implemented').map((x) => x.id);
  assert.deepEqual(implemented, ['business-silk', 'function']);
  for (const s of ['implemented', 'experimental', 'planned', 'blocked']) assert.ok(n.capabilities.some((c) => c.status === s), `capabilities ${s}`);
});

test('the open-silk hero carries Open Neuralese after the three Less and before Business Silks; the FAQ answers it', () => {
  for (const lang of ['en', 'vi']) {
    const b = renderBlock('pitch', lang, 'open-silk');
    const at = b.indexOf('### Open Neuralese');
    assert.ok(at > b.indexOf('Less Rediscovery') && at < b.indexOf('## Business'), `${lang}: order`);
    assert.ok(b.includes(n[lang].definition) && b.includes(n[lang].notThis), `${lang}: definition and limits`);
    for (const x of n.assetTypes) assert.ok(b.includes(`| ${x.name} |`), `${lang}: ${x.id}`);
    assert.ok(renderBlock('faq', lang, 'open-silk').includes('Open Neuralese'), `${lang}: faq`);
  }
});

test('entities, keywords and the positioning pages name Open Neuralese and Open Library', () => {
  const e = JSON.parse(read('registry/entities.json')).entities;
  for (const id of ['open-neuralese', 'open-library']) assert.ok(e.some((x) => x.id === id), id);
  assert.ok(JSON.parse(read('registry/keywords.json')).clusters.some((c) => c.id === 'open-neuralese'));
  for (const f of ['docs/POSITIONING.md', 'docs/POSITIONING.vi.md', 'llms.txt']) assert.ok(read(f).includes('Open Neuralese'), f);
});

test('claims gate: latent communication, international standard and savings are refused; the limits sentence passes', () => {
  for (const s of ['OpenSilk uses latent communication between agents.', 'Open Neuralese, the international Neuralese standard.', 'Neuralese saves half your tokens.', 'Open Neuralese là chuẩn Neuralese quốc tế.']) {
    assert.ok(checkClaims('a.md', s, m).some((f) => f.id === 'claims-forbidden'), s);
  }
  for (const l of ['en', 'vi']) assert.deepEqual(checkClaims('a.md', `${n[l].definition} ${n[l].notThis} ${n[l].claims}`, m), [], l);
});

// [2026-12-15 06:30 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner 2026-12-15: the category line is the key point.
test('the category line leads the shared value block and llms.txt', async () => {
  const { renderValue } = await import('../automation/lib/core.mjs');
  const mm = JSON.parse(readFileSync(new URL('../brand/messaging.json', import.meta.url), 'utf8'));
  for (const vi of [false, true]) {
    const cat = vi ? mm.vi.category : mm.category;
    const v = renderValue(vi, mm);
    assert.ok(v.includes('**Open Backend — ' + cat + '.**'), 'value block ' + (vi ? 'vi' : 'en')); // [2026-12-27 10:41 PM Johnny Chu - Chu Hoàng Anh] OBM-1 — brand is Open Backend
    assert.match(v, vi ? /bản nháp/ : /draft/);
  }
  const llms = readFileSync(new URL('../llms.txt', import.meta.url), 'utf8');
  assert.ok(llms.split('\n').slice(0, 4).join('\n').includes(mm.category), 'llms.txt opens with the category');
});
