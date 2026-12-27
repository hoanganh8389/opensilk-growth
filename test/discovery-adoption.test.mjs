// [2026-12-27 06:34 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-2/3 — traffic classes (8, verification, no PII), GitHub Traffic history (dedupe of
//   overlapping 14-day windows, partial days, freshness UNKNOWN ≠ 0, uniques never summed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aggregate, classifyRequest, TRAFFIC_CLASSES } from '../automation/lib/traffic-class.mjs';
import { fetchRecord, freshness, mergeHistory, totals } from '../automation/lib/github-traffic.mjs';

const BROWSER = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

test('classifier: one example per class, verification raises or rejects a claim', () => {
  const cases = [
    [{ userAgent: BROWSER }, 'human', 'heuristic'],
    [{ userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', verification: true }, 'search_crawler', 'verified'],
    [{ userAgent: 'Mozilla/5.0 (compatible; Baiduspider/2.0)' }, 'search_crawler', 'claimed'],
    [{ userAgent: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0' }, 'ai_search_crawler', 'claimed'],
    [{ userAgent: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0' }, 'ai_user_retrieval', 'claimed'],
    [{ userAgent: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2)' }, 'training_crawler', 'claimed'],
    [{ userAgent: 'python-requests/2.32', path: '/wp-json/bizcity-library/v1/agent/search' }, 'agent_api', 'heuristic'],
    [{ userAgent: 'tracking-open-library/0.26.0' }, 'internal_ci', 'claimed'],
    [{ userAgent: '' }, 'unknown', 'none'],
  ];
  for (const [input, cls, conf] of cases) {
    const r = classifyRequest(input);
    assert.equal(r.class, cls, input.userAgent);
    assert.equal(r.confidence, conf, input.userAgent);
  }
  assert.deepEqual(new Set(cases.map((c) => c[1])), new Set(TRAFFIC_CLASSES));
});

test('classifier: a crawler name that fails verification is unknown (spoofed), never counted as that crawler', () => {
  const r = classifyRequest({ userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1)', verification: false });
  assert.equal(r.class, 'unknown');
  assert.match(r.rule, /^spoofed:/);
});

test('classifier: an HTTP client off the agent routes is not an agent; a bot-looking browser UA is not human', () => {
  assert.equal(classifyRequest({ userAgent: 'curl/8.5', path: '/open-library/open-silk/function/x/' }).class, 'unknown');
  assert.equal(classifyRequest({ userAgent: 'Mozilla/5.0 (X11; Linux) HeadlessChrome/120' }).class, 'unknown');
});

test('classifier privacy: the result never carries the user agent, IP or path', () => {
  const ua = 'Mozilla/5.0 (compatible; Googlebot/2.1)';
  const r = classifyRequest({ userAgent: ua, path: '/secret/path?q=nguyen', verification: true });
  assert.deepEqual(Object.keys(r).sort(), ['class', 'confidence', 'operator', 'rule']);
  assert.ok(!JSON.stringify(r).includes('secret') && !JSON.stringify(r).includes(ua));
});

test('aggregate: counts per class and confidence, unknown classes fold into unknown', () => {
  const a = aggregate([{ class: 'human', confidence: 'heuristic' }, { class: 'human', confidence: 'heuristic' }, { class: 'weird', confidence: 'x' }]);
  assert.equal(a.human.total, 2);
  assert.equal(a.unknown.total, 1);
  assert.equal(a.unknown.none, 1);
});

const api = (rows, kind) => ({ count: rows.reduce((s, r) => s + r[1], 0), uniques: 9, [kind]: rows.map(([d, c, u]) => ({ timestamp: `${d}T00:00:00Z`, count: c, uniques: u })) });

test('history: overlapping windows keep one row per day, newest fetch wins, today stays partial until a later fetch', () => {
  const r1 = fetchRecord({ views: api([['2026-12-25', 10, 3], ['2026-12-26', 4, 2]], 'views'), clones: api([['2026-12-26', 1, 1]], 'clones') }, '2026-12-26T09:00:00Z');
  const h1 = mergeHistory(null, r1, 'open-silk');
  assert.equal(h1.days.find((d) => d.date === '2026-12-26').partial, true);
  const r2 = fetchRecord({ views: api([['2026-12-26', 7, 3], ['2026-12-27', 2, 1]], 'views'), clones: api([], 'clones') }, '2026-12-27T09:00:00Z');
  const h2 = mergeHistory(h1, r2, 'open-silk');
  assert.deepEqual(h2.days.map((d) => d.date), ['2026-12-25', '2026-12-26', '2026-12-27']);
  const d26 = h2.days.find((d) => d.date === '2026-12-26');
  assert.equal(d26.views, 7);
  assert.equal(d26.partial, false);
  // an older fetch replayed later never overwrites a newer one
  const h3 = mergeHistory(h2, r1, 'open-silk');
  assert.equal(h3.days.find((d) => d.date === '2026-12-26').views, 7);
  assert.equal(h3.windows.length, 2);
});

test('history: totals skip partial days and never sum uniques; no data is null, not 0', () => {
  const r = fetchRecord({ views: api([['2026-12-25', 10, 3], ['2026-12-26', 4, 2]], 'views'), clones: api([['2026-12-25', 2, 1]], 'clones') }, '2026-12-26T09:00:00Z');
  const h = mergeHistory(null, r, 'x');
  assert.deepEqual(totals(h, '2026-12-01', '2026-12-31'), { days: 1, views: 10, clones: 2 });
  assert.ok(!('uniques' in totals(h, '2026-12-01', '2026-12-31')));
  assert.deepEqual(totals(h, '2025-01-01', '2025-01-31'), { days: 0, views: null, clones: null });
});

test('freshness: no history is stale with hours null (UNKNOWN), 36 h is the limit', () => {
  assert.deepEqual(freshness(null, '2026-12-27T00:00:00Z'), { stale: true, hours: null });
  const h = { last_fetched_at: '2026-12-26T00:00:00Z' };
  assert.equal(freshness(h, '2026-12-27T11:00:00Z').stale, false);
  assert.equal(freshness(h, '2026-12-27T13:00:00Z').stale, true);
});
