// [2026-12-14 12:06 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — order of the three Less, hero sections, Silk counting and the "thousands is a target" rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMessaging, loadRegistry, renderBlock } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';
import { countSilks } from '../automation/lib/silk.mjs';

const ORDER = ['Less Rebuilding', 'Less Rewriting', 'Less Rediscovery'];
const inOrder = (text) => ORDER.map((x) => text.indexOf(x)).every((v, i, a) => v >= 0 && (i === 0 || v > a[i - 1]));

test('the three Less: exact names, canonical order, in messaging and in every generated block that uses them', () => {
  const m = loadMessaging();
  assert.equal(m.agentLess.tagline, 'Agent Less. Build More.');
  assert.deepEqual(m.agentLess.less.map((x) => x.name), ORDER);
  for (const lang of ['en', 'vi']) for (const kind of ['value', 'pitch']) {
    const b = renderBlock(kind, lang, 'open-silk');
    assert.ok(b.includes(m.agentLess.tagline), `${kind} ${lang}: tagline`);
    assert.ok(inOrder(b), `${kind} ${lang}: order`);
    assert.deepEqual(checkClaims('x.md', `${b}\n90% target`, m), [], `${kind} ${lang}: claims`);
  }
});

test('hero: quickstart is pinned, every route and business repo is linked, Silk numbers come from the inventory', () => {
  const m = loadMessaging();
  const b = renderBlock('pitch', 'en', 'open-silk');
  assert.ok(b.includes(m.agentLess.quickstart.skillUrl) && m.agentLess.quickstart.skillUrl.includes(`/${m.agentLess.quickstart.skillVersion}/`));
  for (const r of [...m.agentLess.routes, ...m.agentLess.apps]) assert.ok(b.includes(`/${r.repo}`), r.repo);
  assert.ok(b.indexOf('Business Silks') < b.indexOf('Quick start') && b.indexOf('Quick start') < b.indexOf('Public benchmarks'));
});

test('every registered repo that says what it reduces uses one of the three Less', () => {
  const ids = new Set(loadMessaging().agentLess.less.map((x) => x.id));
  for (const r of loadRegistry().repositories) if (r.agentLess) assert.ok(ids.has(r.agentLess.less) && r.agentLess.en && r.agentLess.vi, r.name);
});

test('"thousands of Silks" must read as a target on the same line', () => {
  const m = loadMessaging();
  assert.ok(checkClaims('a.md', 'OpenSilk has thousands of Business Silks.', m).some((f) => f.id === 'claims-silk-count'));
  assert.ok(checkClaims('a.md', 'Có hàng nghìn Business Silks.', m).some((f) => f.id === 'claims-silk-count'));
  assert.deepEqual(checkClaims('a.md', 'Building toward thousands of Business Silks.', m), []);
  assert.deepEqual(checkClaims('a.md', 'Hướng tới hàng nghìn Business Silks.', m), []);
});

test('silk count: distinct ids, domains, declared status only', () => {
  const s = (id, extra = '') => ({ repo: 'r', text: `---\nid: ${id}\n${extra}---\n` });
  const out = countSilks([s('a.x', 'verification: reported\n'), s('a.x', 'verification: reported\n'), s('b.y', 'derived_from: []\n'), s('b.z', 'derived_from: [o/r:a.x]\n')], [{ url: 'u1' }, { url: 'u1' }]);
  assert.deepEqual([out.total, out.inLibrary, out.domains, out.reportedBySource, out.independentlyVerified, out.declaredReuse, out.tokenSavings], [3, 1, ['a', 'b'], 1, 0, 1, null]);
});
