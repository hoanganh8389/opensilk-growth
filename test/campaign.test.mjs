// [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — KILL SAAS NOW is the single campaign (owner 2026-12-15).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMessaging, loadRegistry, renderBlock, applyBlock, readBlock, renderFooter } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';

const m = loadMessaging();
const k = m.campaign;

test('the hero is exactly the owner image, in order, in both languages', () => {
  assert.deepEqual(k.en.hero, ['KILL SAAS NOW.', '10 minutes. 90% done.', 'If you want.']);
  assert.equal(k.en.tagline, undefined, 'no tagline line (owner second image)');
  assert.deepEqual(k.vi.hero, ['Bỏ SaaS chỉ trong 10 phút,', '90% đã xong,', 'nếu bạn muốn.']);
  assert.equal(k.vi.hero.join(' '), 'Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn.');
  for (const lang of ['en', 'vi']) {
    const b = renderBlock('campaign', lang, 'open-ketoan');
    const t = b.split('\n').find((l) => l.startsWith('**' + k[lang].hero[0]));
    assert.ok(t, `${lang}: hero line`);
    let at = -1;
    for (const h of k[lang].hero) { const i = t.indexOf(h); assert.ok(i > at, `${lang}: order of ${h}`); at = i; }
  }
});

test('the four ownership promises link to the apps and OpenSilk', () => {
  assert.deepEqual(k.promises.map((p) => p.id), ['customers', 'sales', 'numbers', 'technology']);
  const b = renderBlock('campaign', 'en', 'open-cake');
  for (const [line, repos] of [['Own your customers', ['open-cake']], ['Own your sales', ['open-kiot', 'open-pos']], ['Own your numbers', ['open-ketoan']], ['Own your technology', ['open-backend']] /* [2026-12-27 11:16 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — repo renamed to open-backend: links follow the GitHub name */]) {
    const l = b.split('\n').find((x) => x.includes(line));
    for (const r of repos) assert.ok(l.includes(`https://github.com/hoanganh8389/${r})`), `${line} → ${r}`);
  }
  assert.ok(b.includes('Kill CRM SaaS. Own Your Customers.'), 'repo hook');
});

test('every profile carries the campaign block, first, once', () => {
  for (const [name, p] of Object.entries(loadRegistry().profiles)) assert.equal(p.blocks[0], 'campaign', name);
  const body = renderBlock('campaign', 'en', 'open-silk');
  let t = applyBlock('# X\n\n**English** · [Tiếng Việt](README.vi.md)\n\n<!-- opensilk:value:start -->\nv\n<!-- opensilk:value:end -->\n', 'campaign', body);
  assert.ok(t.indexOf('opensilk:campaign:start') < t.indexOf('opensilk:value:start'), 'above the value block');
  const again = applyBlock(t, 'campaign', body);
  assert.equal(again, t, 'idempotent');
  assert.equal(again.split('opensilk:campaign:start').length - 1, 1, 'one marker');
  assert.equal(readBlock(again, 'campaign'), body);
});

test('the footer is the campaign, not Clone Everything; old names stay as tools', () => {
  const f = renderFooter('both');
  assert.ok(f.includes('## [KILL SAAS NOW]') && f.includes('## [Bỏ SaaS chỉ trong 10 phút]'));
  assert.ok(!f.includes('## [Clone Everything]'));
  for (const n of ['Clone Everything', 'Excel to Anything', 'Screenshot to Anything', 'HTML to Anything']) assert.ok(f.includes(`[${n}](`), n);
});

test('only the approved slogans skip the 90% footnote; forbidden claims still fail', () => {
  assert.deepEqual(checkClaims('a.md', 'KILL SAAS NOW. 10 minutes. 90% done. If you want.', m).filter((f) => f.level === 'error'), []);
  assert.ok(checkClaims('a.md', 'OpenSilk handles 90% of every business.', m).some((f) => f.id === 'claims-qualifier'));
  assert.ok(checkClaims('a.md', 'OpenSilk saves 90% of tokens.', m).some((f) => f.id === 'claims-forbidden'));
  for (const lang of ['en', 'vi']) {
    const b = renderBlock('campaign', lang, 'open-silk');
    assert.deepEqual(checkClaims('README.md', b, m).filter((f) => f.level === 'error'), [], lang);
  }
});

test('the call to action falls back to an existing repo until the campaign repo is published', () => {
  // [2026-12-19 05:41 PM Johnny Chu - Chu Hoàng Anh] EXP — open-silk now carries the experience hero; check a KILL SAAS NOW repo.
  const b = renderBlock('campaign', 'en', 'open-ketoan');
  if (!k.published) assert.ok(!b.includes('github.com/hoanganh8389/awesome-kill-saas'), 'no dead link before publication');
  assert.ok(b.includes(`github.com/hoanganh8389/${k.published ? k.repo : k.fallbackRepo}`));
});
