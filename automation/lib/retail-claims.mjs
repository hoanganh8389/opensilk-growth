// [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — claim gate for retail leadership (docs/RETAIL-LEADERSHIP.md §3–7).
// Five claims are never mixed: GitHub sector star rank, first-choice positioning, market rank, license fees, top-three cases,
// and the 100,000 orders/day throughput target. The unit is one line (a heading, a sentence, a table row): a qualifier at the
// end of the file does not cover a headline elsewhere. Regex is not proof: sensitive claims still need human review.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './core.mjs';

const lower = (s) => (s ?? '').toLowerCase();
export const loadCases = (root = ROOT) => JSON.parse(readFileSync(join(root, 'registry', 'retail-cases.json'), 'utf8'));

const QUALIFIER = /\b(targets?|goals?|aim(s|ing|ed)?|aspir\w*|not (yet )?measured)\b|mục tiêu|hướng tới|chưa đo|chưa phải kết quả/i;
const ORDERS_100K = /(\b100\s?k\b|\b100[.,\s]000\b)/i;
const ORDERS = /\borders?\b|đơn/i;
const E2E = /end[- ]to[- ]end|\be2e\b|xuyên suốt|toàn hệ thống|the (whole |entire )?system\b/i;
const RANK_ONE = /\btop\s?-?1\b|#\s?1\b|\bno\.?\s?1\b|\bnumber one\b|số\s?1\b|\bhạng nhất\b|đứng đầu|\bfirst in\b|top đầu|hàng đầu|nhóm (dẫn )?đầu|\bamong the (top|leading)\b|\btop[- ]tier\b/i;
const VIETNAM = /việt nam|vietnam|\bvn\b/i;
const FIRST_CHOICE = /first[- ]choice|lựa chọn( mã nguồn mở)?( ưu tiên)? số\s?1/i;
const POSITIONING = /\baim(s|ing)?\b|\baspir\w*|\btoward|hướng tới|mục tiêu|định vị|positioning/i;
const STAR = /github|\bstars?\b|stargazers/i;
const STAR_SCOPE = /retail|accounting|bán lẻ|kế toán/i;
const MARKET = /\bmarket\b|thị trường|thị phần|doanh thu|revenue|market share/i;
const UNVERIFIED = /owner[-_ ]reported|under verification|being verified|unverified|not (yet )?verified|đang xác minh|chưa (được )?xác minh|chủ cung cấp|theo thông tin (của )?chủ/i;
const SURVEYED = /surveyed set|survey(ed)? of|tập khảo sát|trong (số|nhóm) (các )?(repo|chủ)[^.]{0,40}khảo sát/i;
const TOP3 =/\btop\s?-?3\b|\btop three\b|\btop-three\b/i;
const CASE_CONTEXT = /chain|chuỗi|sector|ngành/i;
const CASE_PENDING = /owner[-_ ]reported|in preparation|being prepared|đang chuẩn bị|chủ cung cấp|chủ xác nhận|theo thông tin (của )?chủ|case files?|hồ sơ case|retail-cases/i;
// [2026-12-27 08:52 PM Johnny Chu - Chu Hoàng Anh] CLAIMS-FREE-U — `\\b` treats đ as a non-word character, so "2.0 đang" read as "0 đ": a lone 0 (not part of 2.0 / 10 / 0,5) followed by đ / đồng / VND and no more letters.
const FREE = /(?<![\p{L}\p{N}.,])0\s?(đ|đồng|vnd)(?![\p{L}\p{N}])|\bzero (software )?licen[cs]e|miễn phí|free of charge/iu;
const LICENSE = /bản quyền|licen[cs]e/i;
const NOT_LICENSE = /hosting|hạ tầng|server|máy chủ|\bservices?\b|dịch vụ|triển khai|deployment|tư vấn|consulting|vận hành|operations|tích hợp|integration/i;
const COSTS_SEPARATE = /không đồng nghĩa|does(n't| not) mean|is not the same as|separate|tính riêng|not included|không (bao )?gồm|may cost|có thể tốn|chi phí (khác|riêng)|extra|riêng\b|apart/i;
const MARKET_NEGATED = /\b(not|never|no)\s+(a\s+)?(market|ranking)|không phải (là )?(xếp hạng )?(thị trường|thị phần)/i;
const OURS = /bizcity|opensilk|open-silk|open silk|open-backend|open backend|open-ketoan|open-kiot|open-cake|mã nguồn mở|open[- ]source/i;
const near = (line, re, at, before = 40, after = 60) => re.test(line.slice(Math.max(0, at - before), at + after));
const ALL_FREE = /completely free|totally free|hoàn toàn miễn phí|100\s?% miễn phí|free forever/i;

const PROVEN = new Set(['achieved', 'evidence_reviewed', 'publication_approved', 'verified']);
const TIER = (t) => Number(String(t ?? 'T0').replace(/\D/g, '')) || 0;

// Lines a claim check reads: no fenced code, no HTML comments (change stamps), no lines that list what NOT to say.
export function claimLines(text, prohibition) {
  const out = [];
  let fence = false;
  const src = (text ?? '').replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
  src.split('\n').forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; return; }
    if (fence || !line.trim() || (prohibition && prohibition.test(line))) return;
    out.push({ n: i + 1, line });
  });
  return out;
}

// state = messaging.retailLeadership (targets, differentiators), cases = registry/retail-cases.json, today for staleness.
export function checkRetailClaims(path, text, { retail, cases = [], prohibition, today = new Date() } = {}) {
  if (!retail) return [];
  const f = [];
  const add = (id, n, message) => f.push({ level: 'error', id, file: `${path}:${n}`, message, fix: 'docs/RETAIL-LEADERSHIP.md' });
  const orders = retail.targets?.ordersPerDay ?? {};
  const rank = retail.differentiators?.githubSectorStarsRank ?? {};
  const approvedCases = cases.filter((c) => c.status === 'publication_approved').map((c) => lower(c.id));

  for (const { n, line } of claimLines(text, prohibition)) {
    const l = lower(line);

    // 1. Throughput: 100,000 orders/day is a target until T2+ evidence exists, and stays inside its tier's scope.
    if (ORDERS_100K.test(line) && ORDERS.test(line)) {
      const proven = PROVEN.has(orders.status) && orders.evidenceRef && l.includes(lower(orders.evidenceRef));
      if (!QUALIFIER.test(line) && !proven) add('claims-throughput', n, '100,000 orders/day stated as achieved. It is a target (T0) until end-to-end evidence (T2+) is linked on the same line; say "target" / "mục tiêu" / "hướng tới".');
      if (proven && E2E.test(line) && TIER(orders.evidenceTier) < 2) add('claims-scope', n, `end-to-end wording on a ${orders.evidenceTier} (component) result; a component benchmark never proves the whole system.`);
    }

    // 2. "#1 / top đầu in Vietnam" ([2026-12-09 11:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-TOP: the top group is the same kind of claim): first-choice positioning, GitHub sector star rank, or (unsupported) market rank.
    if ((RANK_ONE.test(line) || FIRST_CHOICE.test(line)) && (VIETNAM.test(line) || FIRST_CHOICE.test(line))) {
      if (FIRST_CHOICE.test(line)) {
        if (!POSITIONING.test(line)) add('claims-first-choice', n, 'first choice is a strategic positioning, not a ranking: write "aims to be" / "hướng tới trở thành".');
        if (MARKET.test(line) && !MARKET_NEGATED.test(line)) add('claims-scope', n, 'first-choice positioning is not a market rank or market share.');
      } else if (STAR.test(line)) {
        if (!STAR_SCOPE.test(line)) add('claims-scope', n, 'a GitHub star rank must name its scope (open-source retail / accounting repositories).');
        if (MARKET.test(line) && !MARKET_NEGATED.test(line)) add('claims-scope', n, 'GitHub stars never prove a market rank, market share or revenue.');
        if (rank.status === 'verified') {
          if (!l.includes('retail-star-ranking')) add('claims-star-rank', n, 'link the ranking snapshot (reports/retail-star-ranking) on the same line.');
          const age = rank.snapshotDate ? (today - new Date(rank.snapshotDate)) / 86400000 : Infinity;
          if (age > (rank.maxAgeDays ?? 90)) add('claims-stale', n, `the star-ranking snapshot (${rank.snapshotDate ?? 'none'}) is older than ${rank.maxAgeDays ?? 90} days; refresh it before quoting the rank.`);
          // [2026-12-09 11:40 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK — a surveyed set is not all of Vietnam: the line says so.
          if (rank.coverage !== 'complete' && !SURVEYED.test(line)) add('claims-scope', n, 'the star ranking covers a surveyed set, not every Vietnamese account: say "in the surveyed set" / "trong tập khảo sát" on the same line.');
        } else if (!UNVERIFIED.test(line)) {
          add('claims-star-rank', n, `the GitHub sector star rank is ${rank.status ?? 'unverified'}: say "owner-reported" / "đang xác minh" on the same line, or verify it first (reports/retail-star-ranking).`);
        }
      } else if (!POSITIONING.test(line) && !QUALIFIER.test(line)) {
        add('claims-market-rank', n, '"#1 / Top 1 / top đầu / hàng đầu in Vietnam" with no scope reads as a market rank, which has no evidence. Scope it (GitHub stars of retail/accounting repos, owner-reported) or phrase it as an aim.');
      }
    }

    // 3. Top-three sector chains: a customer reference needs a reviewed, publishable case file.
    if (TOP3.test(line) && CASE_CONTEXT.test(line)) {
      const cited = approvedCases.some((id) => l.includes(id));
      if (!cited && !CASE_PENDING.test(line)) add('claims-case', n, 'top-three chain references are owner-reported until a case file is reviewed and approved for publication; say so on the same line or cite the approved case id.');
    }

    // 4. "0 VND" is the license fee of the open-source components, never free hosting, services or operations.
    // "miễn phí" counts only on lines about our ecosystem (a law offering free state software is not our claim); "0 VND / zero" always.
    // Hosting / services are judged near the phrase, so "0 đồng bản quyền … kinh nghiệm triển khai" further on is not an overclaim.
    const free = FREE.exec(line);
    const loose = free && /miễn phí|free of charge/i.test(free[0]);
    // "0 đồng" as an amount (an empty money cell becomes 0 đồng) is not a price claim: only a line about cost counts.
    const aboutCost = free && near(line, /phí|\bfees?\b|\bprice|\bgiá\b|\bcost|bản quyền|licen[cs]e|miễn phí|\bfree\b/i, free.index, 30, 40);
    if (free && (loose ? OURS.test(line) : aboutCost || near(line, OURS, free.index, 60, 30))) {
      if (ALL_FREE.test(line)) add('claims-license-scope', n, '"completely free" is not allowed: only open-source license fees are zero.');
      else if (!loose && !near(line, LICENSE, free.index, 20, 40)) add('claims-license-scope', n, '"0 VND / zero" must say it is the software license fee (bản quyền / license).');
      if (near(line, NOT_LICENSE, free.index) && !COSTS_SEPARATE.test(line)) add('claims-license-scope', n, 'free / 0 VND next to hosting, integration, services or operations: say those cost extra (tính riêng / separate).');
    }
  }
  return f;
}

// [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — registry/retail-cases.json is public: nothing identifying before approval.
const CASE_REQUIRED = ['id', 'sector', 'period', 'status', 'role', 'product'];
const CASE_REVIEWED = ['top3Basis', 'evidenceRef'];
const CASE_PUBLIC_ONLY = ['client', 'figures', 'sectorRank'];
export function checkCases(file) {
  const errs = [];
  for (const c of file.cases ?? []) {
    const id = c.id ?? '(no id)';
    for (const k of CASE_REQUIRED) if (c[k] == null) errs.push(`${id}: ${k} is required`);
    if (!file.statuses.includes(c.status)) errs.push(`${id}: unknown status ${c.status}`);
    if (c.status !== 'owner_reported') for (const k of CASE_REVIEWED) if (!c[k]) errs.push(`${id}: ${c.status} needs ${k}`);
    if (c.status !== 'publication_approved') for (const k of CASE_PUBLIC_ONLY) if (c[k] != null) errs.push(`${id}: ${k} may appear only after publication_approved`);
    if (c.status === 'publication_approved' && !c.publicationApproval) errs.push(`${id}: publication_approved needs publicationApproval (who, date)`);
  }
  return errs;
}
