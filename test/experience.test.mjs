// [2026-12-19 05:41 PM Johnny Chu - Chu Hoàng Anh] EXP — experience-first hero on the three foundation repos (owner 2026-12-19).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadMessaging, renderBlock, renderFooter, applyBlock, readBlock } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';

const m = loadMessaging();
const x = m.silkExperience;
const FOUNDATION = ['open-silk', 'opensilk-growth', 'bizcity-platform'];

test('only the three foundation repos carry the experience hero; the rest keep KILL SAAS NOW', () => {
  assert.deepEqual(x.repos, FOUNDATION);
  for (const r of FOUNDATION) for (const l of ['en', 'vi']) {
    const b = renderBlock('campaign', l, r);
    // [2026-12-19 07:11 PM Johnny Chu - Chu Hoàng Anh] EXP — heroInTitle (open-silk): the hero is the README H1, the block starts with the lead and never repeats it.
    if (x.heroInTitle?.includes(r)) { assert.ok(b.startsWith(`**${x[l].lead}**`), `${r} ${l}: lead first`); assert.ok(!b.includes(x[l].hero), `${r} ${l}: hero not repeated`); }
    else assert.ok(b.startsWith(`## ${x[l].hero}`), `${r} ${l}: hero first`);
    assert.ok(!b.includes('kill-saas-now.svg'), `${r} ${l}: no KILL SAAS banner`);
  }
  for (const r of ['open-ketoan', 'open-cake', 'awesome-kill-saas']) assert.ok(renderBlock('campaign', 'en', r).includes('KILL SAAS NOW.'), r);
});

test('order is Silks → real cases → Three Less → tagline', () => {
  for (const l of ['en', 'vi']) {
    const b = renderBlock('campaign', l, 'bizcity-platform');
    const at = [x[l].hero, x[l].business[0], x[l].trust[0], x[l].closing, x[l].lessTitle, 'Less Rebuilding', 'Less Rewriting', 'Less Rediscovery', m.tagline].map((s) => b.indexOf(s));
    assert.ok(at.every((i) => i >= 0), `${l}: every part present`);
    assert.deepEqual([...at].sort((p, q) => p - q), at, `${l}: order`);
    assert.deepEqual(m.agentLess.less.map((y) => y.name), ['Less Rebuilding', 'Less Rewriting', 'Less Rediscovery']);
  }
});

test('two Silk kinds only; every example is a real Silk file on main of its repo', (t) => {
  assert.deepEqual([...new Set(x.examples.map((e) => e.kind))], ['business', 'trust']);
  for (const e of x.examples) {
    // [2026-12-27 11:16 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — repo renamed to open-backend: links follow the GitHub name
    assert.match(e.id, /^[a-z]+\.[a-z0-9-]+$/);
    assert.equal(e.kind === 'trust', e.id.startsWith('trust.'), `${e.id}: kind matches id`);
    assert.ok(renderBlock('campaign', 'en', 'open-silk').includes(`/${e.repo === 'open-silk' ? 'open-backend' : e.repo}/blob/main/${x.library.path}/${e.id}.silk.md)`), e.id);
  }
  // Live check against sibling clones (../<repo>); a missing clone is skipped, never counted as PASS.
  for (const e of x.examples) {
    const dir = new URL(`../../${e.repo}/.git`, import.meta.url);
    if (!existsSync(dir)) { t.diagnostic(`SKIP ${e.id}: no clone ../${e.repo}`); continue; }
    assert.doesNotThrow(() => execFileSync('git', ['-C', fileURLToPath(new URL('./', dir)), 'cat-file', '-e', `origin/main:${x.library.path}/${e.id}.silk.md`], { stdio: 'ignore' }), `${e.id} on ${e.repo} origin/main`);
  }
});

test('no verified / measured claims; claims audit passes', () => {
  for (const r of FOUNDATION) for (const l of ['en', 'vi']) {
    const b = renderBlock('campaign', l, r) + '\n' + renderFooter(l, { repo: r });
    assert.doesNotMatch(b, /verified|đã kiểm chứng|thousands|hàng nghìn|90%\s*(fewer|token)/i, `${r} ${l}`);
    assert.deepEqual(checkClaims('README.md', b, m).filter((f) => f.level === 'error'), [], `${r} ${l}`);
  }
});

test('foundation footer: experience closing, campaign kept as one optional link', () => {
  const f = renderFooter('en', { repo: 'open-silk' });
  assert.ok(f.includes(`**${x.en.closing}**`));
  assert.ok(!f.includes('## [KILL SAAS NOW]'), 'campaign is not a heading here');
  assert.ok(f.includes('](https://github.com/hoanganh8389/awesome-kill-saas)'), 'campaign link kept');
  assert.ok(renderFooter('en', { repo: 'open-ketoan' }).includes('## [KILL SAAS NOW]'), 'other repos unchanged');
});

test('applying the block twice changes nothing', () => {
  const body = renderBlock('campaign', 'vi', 'open-silk');
  const t = applyBlock('# X\n\n<!-- opensilk:campaign:start -->\nold\n<!-- opensilk:campaign:end -->\n', 'campaign', body);
  assert.equal(applyBlock(t, 'campaign', body), t);
  assert.equal(readBlock(t, 'campaign'), body);
});

// [2026-12-19 07:55 PM Johnny Chu - Chu Hoàng Anh] EXP — registry › omitBlocks (owner 2026-12-19): open-ketoan drops the campaign and value blocks; generator and audit read the same list.
test('omitBlocks removes a profile block for one repo only', async () => {
  const { loadRegistry, blocksFor, findRepo } = await import('../automation/lib/core.mjs');
  const reg = loadRegistry();
  const kt = blocksFor(findRepo('open-ketoan', reg), reg);
  // [2026-12-31 11:56 PM Johnny Chu - Chu Hoàng Anh] README-OWNER-FIRST — owner 2026-12-31: open-ketoan moved to the owner-first template; no generated block stays (its README dropped the FAQ).
  assert.deepEqual(kt, []);
  assert.ok(blocksFor(findRepo('open-backend', reg), reg).includes('campaign'), 'repos outside the template keep the campaign');
  assert.deepEqual(blocksFor({ role: 'core', omitBlocks: ['footer'] }, reg), reg.profiles.core.blocks.filter((k) => k !== 'footer'));
});
