// [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 — scoreboard block + summary: built from messaging + reports/scoreboard.json; targets labelled as targets; no sibling repo needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderBlock, applyBlock, loadMessaging } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';

const sb = JSON.parse(readFileSync(new URL('../reports/scoreboard.json', import.meta.url), 'utf8'));

test('scoreboard summary: 59 metrics, nine North Star rows, links to the live report and the strategy', () => {
  const total = Object.values(sb.summary).reduce((a, g) => a + g.total, 0);
  assert.equal(total, 59);
  assert.equal(sb.north_star.length, 9);
  assert.match(sb.report_url, /opensilk-growth\/blob\/main\/reports\/scoreboard\.md$/);
  assert.match(sb.strategy_url, /bizcity-platform\/blob\/main\/docs\/strategy\//);
});

test('scoreboard block (EN + VI): vision, mission, North Star targets, says they are targets, passes the claims policy', () => {
  const m = loadMessaging();
  for (const lang of ['en', 'vi']) {
    const b = renderBlock('scoreboard', lang, 'open-silk');
    assert.ok(b.includes(lang === 'vi' ? m.vi.vision : m.vision));
    assert.ok(b.includes('PE04'));
    // [2026-12-08 05:39 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — nhãn mục tiêu ngắn, không câu cảnh báo
    assert.match(b, lang === 'vi' ? /Mục tiêu D90 và D365/ : /D90 and D365 targets/);
    assert.doesNotMatch(b, /chưa phải kết quả đo|not measured/);
    assert.deepEqual(checkClaims('README', b, m), []);
  }
});

test('scoreboard block goes right before the ecosystem block', () => {
  const md = '# X\n\nintro\n\n<!-- opensilk:ecosystem:start -->\neco\n<!-- opensilk:ecosystem:end -->\n';
  const out = applyBlock(md, 'scoreboard', 'SB');
  assert.ok(out.indexOf('opensilk:scoreboard:start') < out.indexOf('opensilk:ecosystem:start'));
  assert.equal(applyBlock(out, 'scoreboard', 'SB'), out, 'idempotent');
});
