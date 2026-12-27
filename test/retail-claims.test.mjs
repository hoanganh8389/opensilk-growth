// [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — acceptance cases of the retail claim gate (spec GROWTH-RETAIL-100K §12, AT04–AT18).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMessaging } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';
import { checkRetailClaims, checkCases, loadCases } from '../automation/lib/retail-claims.mjs';
import { checkRetailScoreboard, loadRetailScoreboard } from '../automation/retail-scoreboard/run.mjs';
import { rank, loadCohort } from '../automation/retail-star-ranking/run.mjs';

const m = loadMessaging();
// The unverified path is tested on a pinned owner_reported state; the live (verified) state has its own test below.
const pre = structuredClone(m.retailLeadership);
pre.differentiators.githubSectorStarsRank = { ...pre.differentiators.githubSectorStarsRank, status: 'owner_reported', snapshotDate: null, evidenceRef: null };
const ids = (text, opts = {}) => checkRetailClaims('x.md', text, { retail: pre, cases: [], prohibition: /không được nói|never say/i, ...opts }).map((f) => f.id);
const state = (patch) => structuredClone({ ...pre, ...patch });

test('AT04 / AT05: 100k as achieved fails, as a target passes; a qualifier elsewhere does not cover it', () => {
  assert.ok(ids('Bizcity Open đã xử lý 100.000 đơn/ngày.').includes('claims-throughput'));
  assert.ok(ids('We process 100k orders a day.').includes('claims-throughput'));
  assert.deepEqual(ids('Hướng tới 100.000 đơn/ngày (mục tiêu, chưa đo).'), []);
  assert.deepEqual(ids('Aiming for 100,000 orders per day.'), []);
  assert.ok(ids('# Đã xử lý 100.000 đơn/ngày\n\nTất cả con số là mục tiêu.').includes('claims-throughput'));
});

test('AT06: a component result advertised as end-to-end is blocked', () => {
  const retail = state({ targets: { ...m.retailLeadership.targets, ordersPerDay: { value: 100000, status: 'achieved', evidenceTier: 'T1', evidenceRef: 'results/api-run-1' } } });
  assert.ok(ids('End-to-end, the system handles 100,000 orders per day (results/api-run-1).', { retail }).includes('claims-scope'));
  assert.deepEqual(ids('The posting API handled 100,000 orders per day in workload Z (results/api-run-1).', { retail }), []);
});

test('AT07 / AT16: an E2E pass does not make "Top 1 Việt Nam"; a star rank is never a market rank', () => {
  assert.ok(ids('Benchmark E2E đạt, Bizcity Open là Top 1 Việt Nam.').includes('claims-market-rank'));
  assert.ok(ids('Top 1 Vietnam by GitHub stars of retail/accounting repos (owner-reported), the market leader.').includes('claims-scope'));
  assert.ok(ids('Top 1 Việt Nam theo tổng GitHub stars repo bán lẻ/kế toán.').includes('claims-star-rank'));
  assert.deepEqual(ids('Top 1 Việt Nam theo tổng GitHub stars repo bán lẻ/kế toán (chủ cung cấp, đang xác minh).'), []);
  assert.ok(ids('Top 1 Vietnam by GitHub stars (owner-reported).').includes('claims-scope'), 'scope names retail / accounting');
});

test('stale evidence: a verified star rank needs a fresh snapshot and its link', () => {
  const retail = state({ differentiators: { ...m.retailLeadership.differentiators, githubSectorStarsRank: { status: 'verified', snapshotDate: '2026-01-01', maxAgeDays: 90 } } });
  const line = '#1 in Vietnam by GitHub stars of retail/accounting repos in the surveyed set (reports/retail-star-ranking).';
  assert.ok(ids(line, { retail, today: new Date('2026-12-09') }).includes('claims-stale'));
  assert.deepEqual(ids(line, { retail, today: new Date('2026-02-01') }), []);
});

test('first choice is positioning, not a ranking', () => {
  assert.ok(ids('Bizcity Open là lựa chọn mã nguồn mở số 1 cho chuỗi bán lẻ.').includes('claims-first-choice'));
  assert.deepEqual(ids('Bizcity Open hướng tới trở thành lựa chọn mã nguồn mở số 1 Việt Nam.'), []);
  assert.deepEqual(ids('First-choice open-source option | Strategic positioning | never a market ranking'), []);
});

test('AT17: "0 đồng" is the license fee only', () => {
  assert.ok(ids('0 đồng bản quyền, hosting và triển khai miễn phí với Bizcity Open.').includes('claims-license-scope'));
  assert.ok(ids('Bizcity Open: 0 đồng!').includes('claims-license-scope'));
  assert.ok(ids('Bizcity Open hoàn toàn miễn phí.').includes('claims-license-scope'));
  assert.deepEqual(ids('0 đồng bản quyền phần mềm mở; hạ tầng, tích hợp và dịch vụ tính riêng.'), []);
  assert.deepEqual(ids('Mã nguồn mở không đồng nghĩa miễn phí hạ tầng, triển khai và vận hành.'), []);
  assert.deepEqual(ids('Ô tiền bỏ trống khi nhập tệp thành 0 đồng.'), [], 'an amount is not a price claim');
  // [2026-12-27 08:52 PM Johnny Chu - Chu Hoàng Anh] CLAIMS-FREE-U — a version number before a Vietnamese word is not a price.
  assert.deepEqual(ids('Open-Kiot 2.0 đang được phát triển cùng Bizcity Open.'), []);
  assert.deepEqual(ids('Bizcity Open 1.0 đồng bộ đơn hàng về kế toán.'), []);
  assert.ok(ids('Bizcity Open: phí 0đ!').includes('claims-license-scope'));
  assert.ok(ids('Bizcity Open giá 0 VND.').includes('claims-license-scope'));
  assert.deepEqual(ids('Nhà nước hỗ trợ cung cấp miễn phí phần mềm kế toán dùng chung, tích hợp hoá đơn.'), [], 'not our claim');
});

test('AT18: top-three chains need an approved case or an owner-reported label', () => {
  assert.ok(ids('Được các chuỗi TOP 3 ngành tin dùng.').includes('claims-case'));
  assert.deepEqual(ids('Kinh nghiệm tại các chuỗi TOP 3 ngành (chủ cung cấp; hồ sơ case đang chuẩn bị).'), []);
  assert.deepEqual(ids('Used by top-three sector chains (case rc-001).', { cases: [{ id: 'rc-001', status: 'publication_approved' }] }), []);
});

test('quoted, commented and prohibited text is not a claim', () => {
  assert.deepEqual(ids('Không được nói "đã xử lý 100.000 đơn/ngày".'), []);
  assert.deepEqual(ids('```\nTop 1 Việt Nam, 100.000 đơn/ngày\n```'), []);
  assert.deepEqual(ids('<!-- Top 1 Việt Nam, 100.000 đơn/ngày -->'), []);
  assert.ok(checkClaims('x.md', 'Đã xử lý 100.000 đơn/ngày.', m).some((f) => f.id === 'claims-throughput'), 'wired into checkClaims');
});

test('AT11: the retail scoreboard never invents a 0 or a "met"', () => {
  const sb = loadRetailScoreboard();
  assert.deepEqual(checkRetailScoreboard(sb), []);
  const bad = structuredClone(sb);
  bad.metrics[0].actual = 0;
  bad.metrics[1].status = 'met';
  const errs = checkRetailScoreboard(bad);
  assert.ok(errs.some((e) => e.startsWith('RL01')) && errs.some((e) => e.startsWith('RL02')));
  assert.equal(sb.metrics.length, 13);
});

test('AT12: a case without publication approval exposes nothing identifying', () => {
  const file = loadCases();
  assert.deepEqual(checkCases(file), []);
  const leak = { ...file, cases: [{ id: 'rc-001', sector: 'fashion', period: '2019–2021', status: 'owner_reported', role: 'setup', product: 'predecessor', client: 'Real Chain JSC' }] };
  assert.ok(checkCases(leak).some((e) => e.includes('client')));
  const reviewed = { ...file, cases: [{ id: 'rc-002', sector: 'fmcg', period: '2022', status: 'evidence_reviewed', role: 'setup', product: 'open-ketoan' }] };
  assert.ok(checkCases(reviewed).some((e) => e.includes('top3Basis')));
});

test('AT15: one rule set for every owner; only eligible repos count; pending review means draft', () => {
  const cohort = { reviewed: true, coverage: 'complete', methodologyVersion: 't', owners: [
    { owner: 'a', repos: [{ repo: 'pos', eligible: true }, { repo: 'chatbot', eligible: false }] },
    { owner: 'b', repos: [{ repo: 'ledger', eligible: true }] }] };
  const stars = { 'a/pos': 5, 'a/chatbot': 300, 'b/ledger': 30 };
  const r = rank(cohort, (o, x) => stars[`${o}/${x}`]);
  assert.equal(r.rows[0].owner, 'b');
  assert.equal(r.rows[1].total, 5, 'an ineligible repo never adds stars');
  assert.equal(r.draft, false);
  cohort.owners[1].repos.push({ repo: 'maybe', eligible: 'needs_review' });
  assert.equal(rank(cohort, (o, x) => stars[`${o}/${x}`] ?? 0).draft, true);
  const live = loadCohort();
  assert.equal(live.reviewed, true);
  assert.equal(rank(live, () => 0).draft, false, 'the published cohort has nothing pending');
  assert.ok(live.owners.every((o) => o.repos.every((r) => typeof r.eligible === 'boolean')), 'no needs_review left');
});

// [2026-12-09 11:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-TOP — owner 2026-12-09: "Top 1 Việt Nam" → "Top đầu Việt Nam". The top group is still a scoped star claim.
test('top đầu: same rules as a rank — scope, owner-reported, never a market rank', () => {
  assert.ok(ids('Bizcity Open: top đầu Việt Nam.').includes('claims-market-rank'));
  assert.ok(ids('Among the top in Vietnam by GitHub stars of retail/accounting repos.').includes('claims-star-rank'));
  assert.deepEqual(ids('Top đầu Việt Nam theo tổng GitHub stars repo bán lẻ/kế toán (chủ cung cấp, đang xác minh).'), []);
  assert.ok(ids('Hàng đầu Việt Nam theo GitHub stars repo bán lẻ/kế toán (chủ cung cấp), dẫn đầu thị trường.').includes('claims-scope'));
  assert.deepEqual(ids('Vietnamese phone numbers: a lost leading zero restored.'), [], 'a leading zero is not a rank');
});

test('the claim change is recorded and no pillar still says #1', () => {
  const rl = m.retailLeadership;
  assert.ok(rl.version >= 3);
  assert.ok(rl.changes.some((c) => c.version === 3 && c.date && c.approvedBy && c.reason));
  for (const p of [...rl.en.pillars, ...rl.vi.pillars]) assert.doesNotMatch(p.headline, /#\s?1|top\s?1\b|số\s?1/i, p.headline);
  assert.equal(rl.differentiators.githubSectorStarsRank.tier, 'top-group');
  assert.equal(rl.differentiators.githubSectorStarsRank.topGroupSizeStatus, 'confirmed');
  assert.equal(rl.differentiators.githubSectorStarsRank.topGroupSize, 3);
});

test('a zero-priced line in a data model is not a price claim', () => {
  assert.deepEqual(ids('open-kiot P1: `kiot_sale`, `kiot_sale_line` (chụp giá / thuế / ĐVT; SL quy đổi = SL × tỉ lệ; quà 0 đồng), `kiot_sale_payment`, `kiot_stock_move` (có dấu, không trùng theo chứng từ + dòng + lý do)'), []);
});

// [2026-12-09 11:40 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK — the published (verified, surveyed-set) rank.
test('published star rank: link, "surveyed set" and a fresh snapshot on the same line', () => {
  const live = m.retailLeadership.differentiators.githubSectorStarsRank;
  assert.equal(live.status, 'verified');
  assert.equal(live.coverage, 'surveyed-set');
  assert.ok(live.evidenceRef.startsWith('reports/retail-star-ranking/'));
  assert.ok(live.result.rank <= live.topGroupSize, 'top đầu = within the top group');
  const opts = { retail: m.retailLeadership, today: new Date(live.snapshotDate) };
  const on = (t) => checkRetailClaims('x.md', t, opts).map((f) => f.id);
  assert.deepEqual(on('Top đầu Việt Nam: hạng 2/7 trong tập khảo sát theo GitHub stars repo bán lẻ/kế toán ([link](reports/retail-star-ranking)).'), []);
  assert.ok(on('Top đầu Việt Nam theo GitHub stars repo bán lẻ/kế toán ([link](reports/retail-star-ranking)).').includes('claims-scope'), 'surveyed set must be said');
  assert.ok(on('Among the top in Vietnam by GitHub stars of retail/accounting repos in the surveyed set.').includes('claims-star-rank'), 'link required');
  const late = new Date(new Date(live.snapshotDate).getTime() + 91 * 86400000);
  assert.ok(checkRetailClaims('x.md', 'Top đầu Việt Nam trong tập khảo sát theo GitHub stars repo bán lẻ/kế toán (reports/retail-star-ranking).', { ...opts, today: late }).map((f) => f.id).includes('claims-stale'));
  for (const lang of ['en', 'vi']) assert.deepEqual(on(m.retailLeadership[lang].pillars[0].publicForm), [], lang);
});

// [2026-12-09 11:55 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK — a published rank matches its snapshot and stays fresh.
test('published rank: matches its snapshot, warns before 90 days, fails after', async () => {
  const { checkPublished } = await import('../automation/retail-star-ranking/run.mjs');
  const { readFileSync } = await import('node:fs');
  const st = m.retailLeadership.differentiators.githubSectorStarsRank;
  const snap = JSON.parse(readFileSync(new URL(`../${st.evidenceRef}`, import.meta.url), 'utf8'));
  const day = (n) => new Date(new Date(st.snapshotDate).getTime() + n * 86400000);
  assert.deepEqual(checkPublished(st, snap, day(1)), { errors: [], warnings: [] });
  assert.equal(checkPublished(st, snap, day(80)).warnings.length, 1);
  assert.ok(checkPublished(st, snap, day(91)).errors.some((e) => /maxAgeDays/.test(e)));
  assert.ok(checkPublished({ ...st, result: { ...st.result, rank: 1 } }, snap, day(1)).errors.some((e) => /rank 1/.test(e)), 'a rank that differs from the snapshot fails');
  assert.ok(checkPublished(st, { ...snap, draft: true }, day(1)).errors.some((e) => /draft/.test(e)));
  assert.ok(checkPublished(st, null, day(1)).errors.length);
  assert.ok(checkPublished({ ...st, topGroupSize: 1 }, snap, day(1)).errors.some((e) => /outside the top/.test(e)));
  assert.deepEqual(checkPublished({ status: 'owner_reported' }, null), { errors: [], warnings: [] });
});
