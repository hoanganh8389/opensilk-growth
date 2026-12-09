#!/usr/bin/env node
// [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — Retail Leadership Scoreboard: validate registry/retail-scoreboard.json
// and render reports/retail-scoreboard.md + .vi.md. Unknown stays unknown: no 0 for missing, no "met" without evidence.
//   node automation/retail-scoreboard/run.mjs [--check]     --check: exit 1 when invalid or the reports are out of date
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, ROOT } from '../lib/core.mjs';

export const loadRetailScoreboard = (root = ROOT) => JSON.parse(readFileSync(join(root, 'registry', 'retail-scoreboard.json'), 'utf8'));

export function checkRetailScoreboard(sb) {
  const errs = [];
  const seen = new Set();
  for (const m of sb.metrics) {
    if (!/^RL\d{2}$/.test(m.id) || seen.has(m.id)) errs.push(`${m.id}: id must be RLnn and unique`);
    seen.add(m.id);
    if (!sb.statuses.includes(m.status)) errs.push(`${m.id}: unknown status ${m.status}`);
    if (!m.en || !m.vi || !m.target || !m.target_vi) errs.push(`${m.id}: en, vi, target and target_vi are required`);
    if (m.note && !m.note_vi) errs.push(`${m.id}: note needs note_vi`);
    if (m.actual === 0 || m.actual === '0') errs.push(`${m.id}: actual 0 must be a measured value with evidence; write null for unknown`);
    if (m.actual != null && (!m.scope || !m.measuredAt || !m.evidenceRef)) errs.push(`${m.id}: an actual needs scope, measuredAt and evidenceRef`);
    if (m.actual == null && ['met', 'not_met', 'partial'].includes(m.status)) errs.push(`${m.id}: status ${m.status} needs an actual`);
    if (m.status === 'met' && !m.evidenceRef) errs.push(`${m.id}: met needs evidence`);
  }
  return errs;
}

const STATUS = {
  en: { not_measured: 'not measured', owner_reported: 'owner-reported, not verified', partial: 'partial', met: 'met', not_met: 'not met' },
  vi: { not_measured: 'chưa đo', owner_reported: 'chủ cung cấp, chưa xác minh', partial: 'một phần', met: 'đạt', not_met: 'chưa đạt' }
};
export function renderRetailScoreboard(sb, lang) {
  const vi = lang === 'vi';
  const H = vi
    ? ['# Bảng chỉ số Retail Leadership', `[English](retail-scoreboard.md) · Phiên bản ${sb.version}, từ ${sb.since} · nguồn \`registry/retail-scoreboard.json\` · [sổ tay](../docs/RETAIL-LEADERSHIP.vi.md)`, 'Chưa đo là chưa đo, không phải 0. Mục tiêu không phải kết quả. Bảng này tách khỏi [bảng chỉ số adoption](scoreboard.vi.md).', '| Mã | Chỉ số | Mục tiêu | Thực tế | Trạng thái | Phạm vi | Ngày đo | Bằng chứng |']
    : ['# Retail Leadership Scoreboard', `[Tiếng Việt](retail-scoreboard.vi.md) · Version ${sb.version}, since ${sb.since} · source \`registry/retail-scoreboard.json\` · [playbook](../docs/RETAIL-LEADERSHIP.md)`, 'Not measured means not measured, never 0. A target is not a result. Separate from the [adoption scoreboard](scoreboard.md).', '| Id | Metric | Target | Actual | Status | Scope | Measured | Evidence |'];
  const t = (m, k) => (vi && m[`${k}_vi`]) || m[k];
  const rows = sb.metrics.map((m) => `| ${m.id} | ${vi ? m.vi : m.en} | ${t(m, 'target')} | ${t(m, 'actual') ?? '—'} | ${STATUS[lang][m.status]}${t(m, 'note') ? ` (${t(m, 'note')})` : ''} | ${t(m, 'scope') ?? '—'} | ${m.measuredAt ?? '—'} | ${m.evidenceRef ? `[link](../${m.evidenceRef})` : '—'} |`);
  return [H[0], '', H[1], '', H[2], '', H[3], '| --- | --- | --- | --- | --- | --- | --- | --- |', ...rows, ''].join('\n');
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('retail-scoreboard/run.mjs')) {
  const args = parseArgs(process.argv.slice(2));
  const sb = loadRetailScoreboard();
  const errs = checkRetailScoreboard(sb);
  if (errs.length) { for (const e of errs) console.error(`✖ ${e}`); process.exit(1); }
  let stale = false;
  for (const [lang, file] of [['en', 'retail-scoreboard.md'], ['vi', 'retail-scoreboard.vi.md']]) {
    const path = join(ROOT, 'reports', file);
    const want = renderRetailScoreboard(sb, lang);
    const have = existsSync(path) ? readFileSync(path, 'utf8') : null;
    if (args.check) { if (have !== want) { stale = true; console.error(`out of date reports/${file}`); } else console.log(`up to date reports/${file}`); }
    else { writeFileSync(path, want); console.log(`wrote reports/${file}`); }
  }
  if (stale) process.exit(1);
}
