// [2026-12-27 06:46 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-4/P0-5 — zh-CN localization contract and translation-drift gate (Lane 4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMessaging, loadRegistry, loadKeywords, renderBlock, langKey, localize, missingTranslations, readmeTargets, blocksFor, langOf, findRepo } from '../automation/lib/core.mjs';
import { checkDrift, sourceHash, markerLine, markerOf, skeleton } from '../automation/lib/i18n-drift.mjs';

const m = loadMessaging();
const registry = loadRegistry();
const HAN = /[\u4e00-\u9fff]/;

test('langKey keeps the old boolean and accepts the three languages', () => {
  assert.equal(langKey(true), 'vi');
  assert.equal(langKey(false), 'en');
  assert.equal(langKey(undefined), 'en');
  assert.equal(langKey('zh-CN'), 'zh-CN');
  assert.equal(langKey('fr'), 'en');
  assert.equal(langOf('README.zh-CN.md'), 'zh-CN');
  assert.equal(langOf('docs/GEO.vi.md'), 'vi');
  assert.equal(langOf('README.md'), 'en');
});

test('en and vi output is unchanged by the zh-CN view', () => {
  assert.equal(localize(m, 'en'), m);
  assert.equal(localize(m, 'vi'), m);
  for (const kind of blocksFor(findRepo('open-silk', registry), registry)) {
    assert.equal(renderBlock(kind, true, 'open-silk'), renderBlock(kind, 'vi', 'open-silk'), kind);
    assert.equal(renderBlock(kind, false, 'open-silk'), renderBlock(kind, 'en', 'open-silk'), kind);
  }
});

test('every open-silk block renders in Chinese, with the Three Less names kept in English', () => {
  for (const kind of blocksFor(findRepo('open-silk', registry), registry)) {
    const zh = renderBlock(kind, 'zh-CN', 'open-silk');
    assert.ok(zh.length > 0, kind);
    assert.ok(HAN.test(zh), `${kind} has Chinese text`);
  }
  const value = renderBlock('value', 'zh-CN', 'open-silk');
  for (const name of ['Less Rebuilding', 'Less Rewriting', 'Less Rediscovery']) assert.ok(value.includes(name), name);
  const order = ['Less Rebuilding', 'Less Rewriting', 'Less Rediscovery'].map((n) => value.indexOf(n));
  assert.deepEqual([...order].sort((a, b) => a - b), order, 'Three Less keep their order');
});

test('the open-silk blocks have every zh-CN text they need', () => {
  const keys = ['silkExperience', 'agentLess', 'pitch', 'openNeuralese', 'marketPosition', 'faq', 'dualTrust', 'capabilities', 'footer', 'support', 'contact'];
  const gaps = missingTranslations(m, keys.filter((k) => m[k]));
  assert.deepEqual(gaps, []);
  assert.ok(m['zh-CN']?.oneLiner && HAN.test(m['zh-CN'].oneLiner));
});

test('the Chinese FAQ does not claim Chinese accounting or tax compliance', () => {
  const faq = renderBlock('faq', 'zh-CN', 'open-silk');
  assert.ok(faq.includes('不代表符合中国的会计或税务标准'));
  assert.ok(!/符合中国(会计|税务)准则/.test(faq.replace('不代表符合中国的会计或税务标准', '')));
});

test('open-silk declares three README editions, English first', () => {
  const t = readmeTargets(findRepo('open-silk', registry), () => true);
  assert.deepEqual(t.map((x) => [x.file, x.lang]), [['README.md', 'en'], ['README.vi.md', 'vi'], ['README.zh-CN.md', 'zh-CN']]);
});

test('Chinese keyword clusters carry Chinese primary phrases', () => {
  const zh = loadKeywords().clusters.filter((c) => c['zh-CN']);
  assert.ok(zh.length >= 5);
  for (const c of zh) {
    assert.equal(typeof c['zh-CN'].primary, 'string', c.id);
    assert.ok(Array.isArray(c['zh-CN'].supporting), c.id);
  }
  assert.ok(HAN.test(zh.find((c) => c.id === 'accounting-connected')['zh-CN'].primary));
});

// ---- drift gate ----
const SRC = [
  '[English](README.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh-CN.md)',
  '# Title', '', '## Install', '', '```sh', 'npx x', '```', '', 'See [docs](https://example.com/docs).',
  '<!-- opensilk:value:start -->', '## Generated', '[x](https://generated.example)', '<!-- opensilk:value:end -->',
].join('\n');
const zhOf = (src, body) => ['[English](README.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh-CN.md)', markerLine(sourceHash(src)), body].join('\n');
const ZH_OK = zhOf(SRC, ['# 标题', '', '## 安装', '', '```sh', 'npx x', '```', '', '见 [文档](https://example.com/docs)。'].join('\n'));
const ed = (zh, src = SRC) => [{ file: 'README.md', lang: 'en', text: src }, { file: 'README.zh-CN.md', lang: 'zh-CN', text: zh }];
const ids = (f) => f.map((x) => `${x.level}:${x.id}`).sort();

test('generated blocks and the marker are not part of the source hash or skeleton', () => {
  assert.equal(markerOf(ZH_OK), sourceHash(SRC));
  assert.equal(sourceHash(SRC), sourceHash(SRC.replace('[x](https://generated.example)', '[y](https://other.example)')));
  assert.deepEqual(skeleton(SRC).links, ['https://example.com/docs']);
});

test('a current, well-formed zh-CN edition passes', () => {
  assert.deepEqual(checkDrift(ed(ZH_OK)).filter((x) => x.file === 'README.zh-CN.md'), []);
});

test('a zh-CN edition without a source marker is an error', () => {
  assert.deepEqual(ids(checkDrift(ed(ZH_OK.replace(/<!-- opensilk:i18n[^>]*-->\n/, '')))), ['error:i18n-source']);
});

test('a stale translation is a warning, not a CI failure', () => {
  const src2 = SRC.replace('## Install', '## Install\n\nNew paragraph.');
  assert.deepEqual(ids(checkDrift(ed(ZH_OK, src2))), ['warn:i18n-stale']);
});

test('a current edition that lost a heading, a code block or a link is an error', () => {
  assert.deepEqual(ids(checkDrift(ed(ZH_OK.replace('## 安装', '安装')))), ['error:i18n-headings']);
  assert.deepEqual(ids(checkDrift(ed(ZH_OK.replace(/```sh\nnpx x\n```/, 'npx x')))), ['error:i18n-code']);
  assert.deepEqual(ids(checkDrift(ed(ZH_OK.replace('(https://example.com/docs)', '(https://example.com/zh)')))), ['error:i18n-links']);
});

test('an edition that does not link the others gets a lang-switch warning', () => {
  const zh = ZH_OK.replace(' · [Tiếng Việt](README.vi.md)', '');
  const f = checkDrift([{ file: 'README.md', lang: 'en', text: SRC }, { file: 'README.vi.md', lang: 'vi', text: SRC.replace('# Title', '# Tiêu đề') }, { file: 'README.zh-CN.md', lang: 'zh-CN', text: zh }]);
  assert.ok(f.some((x) => x.id === 'lang-switch' && x.file === 'README.zh-CN.md' && x.level === 'warn'));
  assert.ok(!f.some((x) => x.file === 'README.vi.md' && x.level === 'error'), 'a vi edition without a marker is not checked');
});

test('Chinese claims follow the same policy: a target word qualifies 90%, overclaims are refused', async () => {
  const { checkClaims } = await import('../automation/lib/audit.mjs');
  const ids2 = (t) => checkClaims('README.zh-CN.md', t, m).map((x) => x.id).sort();
  assert.deepEqual(ids2('| 任务成功率 | ≥ 90 % |'), ['claims-qualifier']);
  assert.deepEqual(ids2('| 任务成功率（目标） | ≥ 90 % |'), []);
  assert.deepEqual(ids2('OpenSilk 让开发快 10 倍。'), ['claims-forbidden']);
  assert.deepEqual(ids2('保证会计正确。'), ['claims-forbidden']);
});
