#!/usr/bin/env node
// [2026-12-30 09:25 PM Johnny Chu - Chu Hoàng Anh] UJS-1 — User Journey Scoreboard: validate registry/user-journey.json, compute totals, write reports/user-journey.json (read by bizcity.vn and AI tools), .md and .vi.md.
//   node automation/user-journey/run.mjs [--check]     --check: exit 1 when invalid or the reports are out of date
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, ROOT } from '../lib/core.mjs';

export const loadUserJourney = (root = ROOT) => JSON.parse(readFileSync(join(root, 'registry', 'user-journey.json'), 'utf8'));
const last = (c) => c.scores.at(-1);
const isScore = (n) => n === null || (Number.isInteger(n) && n >= 0 && n <= 5);

export function checkUserJourney(s) {
  const e = [];
  const ids = (list, re, n, what) => { const seen = new Set(list.map((x) => x.id)); if (seen.size !== list.length || (n && list.length !== n) || !list.every((x) => re.test(x.id))) e.push(`${what}: ids must match ${re}, be unique${n ? ` and number ${n}` : ''}`); return seen; };
  const U = ids(s.criteria, /^U\d\d$/, 20, 'criteria'); ids(s.work, /^J\d\d$/, 17, 'work'); ids(s.tests, /^T\d\d$/, 10, 'tests'); ids(s.gates, /^G\d$/, 0, 'gates');
  for (const c of s.criteria) {
    if (!c.vi || !c.en || !c.condition_vi) e.push(`${c.id}: vi, en and condition_vi are required`);
    if (!c.scores.length) e.push(`${c.id}: needs at least one score entry (score null = unknown)`);
    let day = '';
    for (const x of c.scores) {
      if (!isScore(x.score)) e.push(`${c.id}: score must be 0–5 or null`);
      if (!/^\d{4}-\d\d-\d\d$/.test(x.as_of) || x.as_of < day) e.push(`${c.id}: scores[] must be dated and in order; add a new entry instead of editing an old one`);
      day = x.as_of;
      if (!['content', 'live', 'runtime', 'user'].includes(x.checked_by)) e.push(`${c.id}: checked_by must be content, live, runtime or user`);
      if (x.score !== null && (!x.seen_vi || !x.evidence?.length)) e.push(`${c.id}: a score needs seen_vi and evidence`);
      if (x.score === 5 && !['runtime', 'user'].includes(x.checked_by)) e.push(`${c.id}: 5 needs a reproducible run or real users, not a reading of the page`);
    }
    c.scores.reduce((a, b) => { if (b.score > a.score && JSON.stringify(a.evidence) === JSON.stringify(b.evidence)) e.push(`${c.id}: a higher score needs new evidence`); return b; });
  }
  for (const r of s.roles) for (const u of r.criteria) if (!U.has(u)) e.push(`role ${r.id}: unknown ${u}`);
  for (const w of s.work) {
    if (!['todo', 'doing', 'blocked', 'done'].includes(w.status)) e.push(`${w.id}: unknown status ${w.status}`);
    if (!w.prompt_vi || !w.acceptance_vi) e.push(`${w.id}: prompt_vi and acceptance_vi are required`);
    if (w.affects !== 'all') for (const u of w.affects) if (!U.has(u)) e.push(`${w.id}: unknown ${u}`);
    if (w.status === 'done' && !w.pr.length) e.push(`${w.id}: done needs a PR`);
    if (w.status === 'blocked' && !w.next_vi) e.push(`${w.id}: blocked needs next_vi`);
  }
  for (const a of s.apps) for (const x of a.scores) if (!isScore(x.verified) || !isScore(x.baseline_estimate)) e.push(`${a.id}.${x.journey}: score must be 0–5 or null`);
  for (const x of [...s.gates, ...s.tests]) {
    if (!['pass', 'fail', 'not_run', 'blocked'].includes(x.status)) e.push(`${x.id}: unknown status ${x.status}`);
    if (['pass', 'fail'].includes(x.status) && !x.evidence.length) e.push(`${x.id}: ${x.status} needs evidence`);
  }
  for (const t of s.tests) if (t.status !== 'not_run' && t.status !== 'blocked' && (!t.sample || t.result === null)) e.push(`${t.id}: a result needs sample and result`);
  for (const k of s.kpi) if ((k.value === null) !== (k.status === 'not_measured') || (k.value !== null && !k.source)) e.push(`kpi ${k.id}: a value needs a source; no value means not_measured`);
  return e;
}

/** Everything a reader needs without doing sums: totals, coverage, role and app views, release decision. */
export function summarize(s) {
  const by = Object.fromEntries(s.criteria.map((c) => [c.id, c]));
  const view = (list) => { const known = list.filter((c) => last(c).score !== null); const points = known.reduce((a, c) => a + last(c).score, 0); return { points, max: list.length * 5, known: known.length, of: list.length, percent: Math.round((points / (list.length * 5)) * 100) }; };
  const total = view(s.criteria);
  const open = s.gates.filter((g) => g.status !== 'pass').map((g) => g.id);
  return {
    as_of: s.criteria.map((c) => last(c).as_of).sort().at(-1),
    total: { ...total, baseline_estimate: s.criteria.reduce((a, c) => a + c.baseline_estimate, 0), first_measured: s.criteria.reduce((a, c) => a + (c.scores[0].score ?? 0), 0), target: s.target },
    checked_by_users: s.criteria.filter((c) => last(c).checked_by === 'user').length,
    release: { ready: total.points >= s.target && !open.length, open_gates: open },
    roles: s.roles.map((r) => ({ id: r.id, vi: r.vi, en: r.en, ...view(r.criteria.map((u) => by[u])) })),
    apps: s.apps.map((a) => { const k = a.scores.filter((x) => x.verified !== null); return { id: a.id, name: a.name, points: k.reduce((n, x) => n + x.verified, 0), max: k.length * 5, known: k.length, of: a.scores.length, baseline_estimate: a.scores.reduce((n, x) => n + x.baseline_estimate, 0) }; }),
    work: Object.fromEntries(['todo', 'doing', 'blocked', 'done'].map((k) => [k, s.work.filter((w) => w.status === k).length]))
  };
}

const ST = { vi: { todo: 'chưa làm', doing: 'đang làm', blocked: 'đang vướng', done: 'xong', pass: 'đạt', fail: 'chưa đạt', not_run: 'chưa chạy' }, en: { todo: 'to do', doing: 'in progress', blocked: 'blocked', done: 'done', pass: 'pass', fail: 'fail', not_run: 'not run' } };
const CH = { vi: { content: 'đọc trang', live: 'đo trên site', runtime: 'chạy thật', user: 'người dùng thử' }, en: { content: 'page review', live: 'measured on site', runtime: 'real run', user: 'user test' } };
const table = (head, rows) => [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map((x) => String(x ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ')).join(' | ')} |`), ''].join('\n');
const link = (e) => (e.startsWith('http') ? `[${e.replace(/^https:\/\/(bizcity\.vn)?/, '') || '/'}](${e})` : `[${e.split('/').at(-1)}](https://github.com/hoanganh8389/opensilk-growth/blob/main/${e})`);

export function render(s, lang) {
  const m = summarize(s); const vi = lang === 'vi'; const t = m.total;
  if (!vi) {
    return ['# User Journey Scoreboard of bizcity.vn', '', `[Tiếng Việt, full version with prompts](user-journey.vi.md) · data: [user-journey.json](user-journey.json) · source: \`registry/user-journey.json\``, '', s.goal_en, '',
      `**${t.points} / 100** on ${m.as_of} (estimate in the brief: ${t.baseline_estimate}; first measurement: ${t.first_measured}; release at ${t.target} with every gate passed). Scored criteria: ${t.known} of ${t.of}; checked with real users: ${m.checked_by_users}. Open gates: ${m.release.open_gates.join(', ') || 'none'}.`, '',
      'This score measures how far a visitor can go alone. It is not a technical, Trust or adoption score and is never added to one.', '',
      '## Criteria', '', table(['Id', 'Criterion', 'Estimate', 'Now', 'How it was checked', 'Evidence'], s.criteria.map((c) => [c.id, c.en, c.baseline_estimate, last(c).score, CH.en[last(c).checked_by], last(c).evidence.map(link).join(', ')])),
      '## By role', '', table(['Role', 'Points', '%', 'Criteria'], s.roles.map((r, i) => [r.en, `${m.roles[i].points}/${m.roles[i].max}`, m.roles[i].percent, r.criteria.join(', ')])),
      '## By product', '', 'Points cover verified journeys only.', '', table(['Product', 'Points', 'Verified journeys', 'Estimate /45'], m.apps.map((a) => [a.name, `${a.points}/${a.max}`, `${a.known}/${a.of}`, a.baseline_estimate])),
      '## Release gates', '', table(['Gate', 'Condition', 'Status'], s.gates.map((g) => [g.id, g.en, ST.en[g.status]])),
      '## Work items', '', table(['Id', 'Work', 'Wave', 'Status', 'PR'], s.work.map((w) => [w.id, w.en, w.wave, ST.en[w.status], w.pr.map(link).join(', ') || '—']))].join('\n');
  }
  return ['# Bảng điểm hành trình người dùng bizcity.vn', '', `[English summary](user-journey.md) · dữ liệu: [user-journey.json](user-journey.json) · nguồn: \`registry/user-journey.json\` · bản cho AI đọc: ${s.links.markdown}`, '', s.goal_vi, '',
    `**${t.points} / 100** ngày ${m.as_of} (ước tính ban đầu ${t.baseline_estimate}; lần đo đầu ${t.first_measured}; đạt khi từ ${t.target} điểm và mọi cổng đều đạt). Đã chấm ${t.known}/${t.of} tiêu chí; đã thử với người dùng thật: ${m.checked_by_users}. Cổng còn mở: ${m.release.open_gates.join(', ') || 'không'}.`, '',
    'Điểm này đo một người mới tự đi được tới đâu. Nó không phải điểm kỹ thuật, Trust hay adoption và không cộng với các điểm đó.', '',
    '## Thang điểm', '', ...s.rubric_vi.map((x, i) => `- **${i}**: ${x}`), '',
    '## 20 tiêu chí', '', table(['Mã', 'Tiêu chí', 'Ước tính', 'Hiện tại', 'Cách kiểm', 'Đã thấy', 'Còn thiếu', 'Điều kiện 5 điểm', 'Bằng chứng'], s.criteria.map((c) => [c.id, c.vi, c.baseline_estimate, last(c).score ?? 'chưa biết', CH.vi[last(c).checked_by], last(c).seen_vi, c.missing_vi, c.condition_vi, last(c).evidence.map(link).join(', ')])),
    '## Theo vai trò', '', table(['Vai trò', 'Điểm', '%', 'Câu hỏi chính', 'Nên viết', 'Tránh', 'Tiêu chí'], s.roles.map((r, i) => [r.vi, `${m.roles[i].points}/${m.roles[i].max}`, m.roles[i].percent, r.question_vi, r.copy_vi, r.avoid_vi, r.criteria.join(', ')])),
    '## Theo sản phẩm', '', 'Ô ghi "đo / ước tính". Dấu — là chưa kiểm chứng, không phải 0.', '', table(['Hành trình', ...s.apps.map((a) => a.name)], [...s.journeys.map((j) => [j.vi, ...s.apps.map((a) => { const x = a.scores.find((y) => y.journey === j.id); return `${x.verified ?? '—'} / ${x.baseline_estimate}`; })]), ['Tổng phần đã đo', ...m.apps.map((a) => `${a.points}/${a.max}`)], ['Trạng thái', ...s.apps.map((a) => a.status_vi)], ['Bài demo chuẩn', ...s.apps.map((a) => a.demo_lesson_vi)]]),
    '## Cổng bắt buộc', '', table(['Cổng', 'Điều kiện', 'Trạng thái', 'Đã thấy'], s.gates.map((g) => [g.id, g.vi, ST.vi[g.status], g.seen_vi])),
    '## Thử với người dùng', '', table(['Mã', 'Việc phải làm được', 'Mục tiêu', 'Trạng thái', 'Kết quả'], s.tests.map((x) => [x.id, x.task_vi, x.target_vi, ST.vi[x.status], x.result])),
    '## KPI chuyển đổi', '', table(['Chỉ số', 'Giá trị', 'Ghi chú'], s.kpi.map((k) => [k.vi, k.value ?? 'chưa đo', k.note_vi])),
    '## 17 việc', '', ...s.waves.map((w) => `- Đợt ${w.id}: ${w.vi}${w.target ? ` (mục tiêu ${w.target} điểm)` : ''}`), '',
    table(['Mã', 'Việc', 'Đợt', 'Lane', 'Tác động', 'Trạng thái', 'Tiếp theo'], s.work.map((w) => [w.id, w.vi, w.wave, w.lanes.map((l) => s.lanes[l]).join(', '), w.affects === 'all' ? 'tất cả' : w.affects.join(', '), ST.vi[w.status], w.next_vi])),
    '## Prompt master', '', 'Chép khối này trước prompt của từng việc.', '', '```text', s.master_prompt_vi, '', s.before_you_start_vi, '```', '',
    '## Prompt từng việc', '', ...s.work.flatMap((w) => [`### ${w.id} · ${w.vi}`, '', '```text', w.prompt_vi, '```', '', `**Nghiệm thu:** ${w.acceptance_vi}`, ''])].join('\n');
}

export const outputs = (s) => ({ 'user-journey.json': JSON.stringify({ ...s, _comment: undefined, generated_by: 'automation/user-journey/run.mjs — edit registry/user-journey.json, not this file', summary: summarize(s) }, null, 2) + '\n', 'user-journey.md': render(s, 'en'), 'user-journey.vi.md': render(s, 'vi') });

if (process.argv[1]?.replace(/\\/g, '/').endsWith('user-journey/run.mjs')) {
  const args = parseArgs(process.argv.slice(2)); const s = loadUserJourney(); const errs = checkUserJourney(s);
  if (errs.length) { for (const x of errs) console.error(`✖ ${x}`); process.exit(1); }
  let stale = false;
  for (const [file, want] of Object.entries(outputs(s))) {
    const path = join(ROOT, 'reports', file);
    if (!args.check) { writeFileSync(path, want); console.log(`wrote reports/${file}`); } else if (!existsSync(path) || readFileSync(path, 'utf8') !== want) { stale = true; console.error(`out of date reports/${file}`); } else console.log(`up to date reports/${file}`);
  }
  const m = summarize(s); console.log(`${m.total.points}/100, open gates: ${m.release.open_gates.join(', ') || 'none'}`);
  if (stale) process.exit(1);
}
