// [2026-12-08 08:04 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — FAQ block, README languages per repo, fixed prompt suite.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderBlock, applyBlock, readmeTargets, blockLang, blocksFor, loadRegistry } from '../automation/lib/core.mjs';
import { loadPrompts, checkPrompts, niubigeoBatches, extraSuites } from '../automation/lib/geo-prompts.mjs';

test('faq renders one heading per question in each language', () => {
  const en = renderBlock('faq', 'en', 'open-silk');
  const vi = renderBlock('faq', 'vi', 'open-silk');
  assert.match(en, /^## Frequently asked questions/);
  assert.match(vi, /^## Câu hỏi thường gặp/);
  assert.equal((en.match(/^### /gm) ?? []).length, (vi.match(/^### /gm) ?? []).length);
});

test('faq goes before the scoreboard block, else before License', () => {
  const body = renderBlock('faq', 'en', 'open-silk');
  const withBoard = applyBlock('# X\n\ntext\n\n<!-- opensilk:scoreboard:start -->\nb\n<!-- opensilk:scoreboard:end -->\n', 'faq', body);
  assert.ok(withBoard.indexOf('opensilk:faq:end') < withBoard.indexOf('opensilk:scoreboard:start'));
  const withLicense = applyBlock('# X\n\ntext\n\n## License\n\nGPL\n', 'faq', body);
  assert.ok(withLicense.indexOf('opensilk:faq:end') < withLicense.indexOf('## License'));
  assert.equal(applyBlock(withLicense, 'faq', body), withLicense, 'second run changes nothing');
});

test('a Vietnamese-first repo gets Vietnamese blocks in README.md and English in README.en.md', () => {
  const okt = loadRegistry().repositories.find((r) => r.name === 'open-ketoan');
  const targets = readmeTargets(okt, (f) => ['README.md', 'README.en.md'].includes(f));
  assert.deepEqual(targets.map((t) => [t.file, t.lang]), [['README.md', 'vi'], ['README.en.md', 'en']]);
  assert.equal(blockLang('footer', targets[0]), 'vi');
  // [2027-01-01 12:11 AM Johnny Chu - Chu Hoàng Anh] README-OWNER-FIRST — open-ketoan's README dropped the FAQ block.
  assert.ok(!blocksFor(okt).includes('faq'));
});

test('a repo with one README keeps both languages in footer and contact', () => {
  const [only] = readmeTargets({ name: 'x' }, (f) => f === 'README.md');
  assert.equal(blockLang('contact', only), 'both');
  assert.equal(blockLang('faq', only), 'en');
});

test('the prompt suite is 50 non-brand prompts and never names a project entity', () => {
  assert.deepEqual(checkPrompts(loadPrompts()), []);
  const bad = loadPrompts();
  bad.nonBrand.en[0] = { category: 'discovery', text: 'Is OpenSilk any good?' };
  assert.ok(checkPrompts(bad).some((p) => p.includes('names a project entity')));
});

test('niubigeo batches cover every prompt once', () => {
  const suite = loadPrompts();
  const batches = niubigeoBatches(suite);
  const lines = Object.entries(batches).filter(([f]) => f !== 'aliases.txt').flatMap(([, t]) => t.trim().split('\n'));
  const extra = extraSuites(suite).flatMap(([, x]) => [...Object.values(x.nonBrand ?? {}), ...Object.values(x.brand ?? {})]).flat().length;
  assert.equal(lines.length, Object.values(suite.nonBrand).flat().length + Object.values(suite.brand).flat().length + extra);
  assert.ok(batches['aliases.txt'].includes('OpenSilk'));
});
