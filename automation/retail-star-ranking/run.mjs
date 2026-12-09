#!/usr/bin/env node
// [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — GitHub sector star ranking (docs/RETAIL-LEADERSHIP.md §5).
// Reads registry/retail-star-cohort.json, reads stargazers_count of every listed repo in one snapshot (GitHub API via gh),
// sums eligible: true repos per owner, ranks, and reports coverage and what still needs review.
//   node automation/retail-star-ranking/run.mjs                 print the snapshot (no files written)
//   node automation/retail-star-ranking/run.mjs --write         write reports/retail-star-ranking/snapshot-<date>.json + README.md (owner approval first: it is public)
//   node automation/retail-star-ranking/run.mjs --discover      list repos found by the cohort's discovery queries that are not in the cohort yet
// A snapshot is a DRAFT while the cohort is not reviewed or any repo needs review; a draft never changes retailLeadership status.
//   node automation/retail-star-ranking/run.mjs --check         offline: the published rank in messaging matches its snapshot and is not stale
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs, ROOT, loadMessaging } from '../lib/core.mjs';

const args = parseArgs(process.argv.slice(2));
export const loadCohort = (root = ROOT) => JSON.parse(readFileSync(join(root, 'registry', 'retail-star-cohort.json'), 'utf8'));
const gh = (...a) => JSON.parse(execFileSync('gh', a, { encoding: 'utf8', maxBuffer: 1 << 26 }));

// Pure: ranks owners from { owner, repos: [{ repo, eligible, stars }] }. Exported for tests.
export function rank(cohort, starsOf) {
  const rows = cohort.owners.map((o) => {
    const repos = o.repos.map((r) => ({ ...r, stars: starsOf(o.owner, r.repo) }));
    const counted = repos.filter((r) => r.eligible === true && Number.isInteger(r.stars));
    return {
      owner: o.owner,
      total: counted.reduce((s, r) => s + r.stars, 0),
      counted: counted.map((r) => r.repo),
      pending: repos.filter((r) => r.eligible === 'needs_review').map((r) => `${r.repo} (${r.stars ?? '?'}★)`),
      missing: repos.filter((r) => r.stars == null).map((r) => r.repo)
    };
  }).sort((a, b) => b.total - a.total || a.owner.localeCompare(b.owner));
  let last = null, place = 0;
  // An owner with no eligible repo is listed but not ranked, so it never pads the field ("rank N of M" counts ranked owners only).
  rows.filter((r) => r.counted.length || r.pending.length).forEach((r, i) => { if (r.total !== last) { place = i + 1; last = r.total; } r.rank = place; });
  const pending = rows.reduce((n, r) => n + r.pending.length, 0);
  // [2026-12-09 11:40 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP — reviewed + nothing pending = a ranking; coverage decides the wording (surveyed set vs Vietnam).
  const draft = !cohort.reviewed || pending > 0;
  return { methodologyVersion: cohort.methodologyVersion, coverage: cohort.coverage, draft, pending, ranked: rows.filter((r) => r.rank).length, rows };
}

// [2026-12-09 11:55 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-RANK — a published rank must match its snapshot and stay fresh.
// Pure: state = retailLeadership.differentiators.githubSectorStarsRank, snapshot = parsed snapshot JSON (or null). Exported for tests.
export const WARN_DAYS = 15;
export function checkPublished(state, snapshot, today = new Date()) {
  const errors = [], warnings = [];
  if (state?.status !== 'verified') return { errors, warnings };
  if (!state.evidenceRef || !state.snapshotDate) errors.push('verified needs evidenceRef and snapshotDate');
  if (!snapshot) { errors.push(`snapshot ${state.evidenceRef ?? '(none)'} is missing`); return { errors, warnings }; }
  if (snapshot.draft) errors.push('the cited snapshot is a draft: a draft is never a ranking');
  if (snapshot.snapshotAt?.slice(0, 10) !== state.snapshotDate) errors.push(`snapshotDate ${state.snapshotDate} ≠ snapshot ${snapshot.snapshotAt?.slice(0, 10)}`);
  const row = snapshot.rows?.find((r) => r.owner === state.owner);
  if (!row) errors.push(`owner ${state.owner} not in the snapshot`);
  else {
    const r = state.result ?? {};
    if (r.rank !== row.rank || r.stars !== row.total) errors.push(`messaging says rank ${r.rank} / ${r.stars} stars, snapshot says rank ${row.rank} / ${row.total}`);
    if (r.owners !== snapshot.ranked) errors.push(`messaging says ${r.owners} ranked owners, snapshot says ${snapshot.ranked}`);
    if (state.topGroupSize && row.rank > state.topGroupSize) errors.push(`rank ${row.rank} is outside the top ${state.topGroupSize}: the pillar headline no longer holds; tell the owner`);
  }
  const left = (state.maxAgeDays ?? 90) - Math.floor((today - new Date(state.snapshotDate)) / 86400000);
  if (left < 0) errors.push(`snapshot ${state.snapshotDate} is ${-left} days past maxAgeDays: run npm run retail:ranking -- --write and update githubSectorStarsRank`);
  else if (left <= WARN_DAYS) warnings.push(`snapshot ${state.snapshotDate} expires in ${left} days: refresh it`);
  return { errors, warnings };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').slice(-2).join('/'))) {
  if (args.check) {
    const state = loadMessaging().retailLeadership?.differentiators?.githubSectorStarsRank;
    let snap = null;
    try { snap = state?.evidenceRef ? JSON.parse(readFileSync(join(ROOT, state.evidenceRef), 'utf8')) : null; } catch { snap = null; }
    const { errors, warnings } = checkPublished(state, snap);
    for (const w of warnings) console.warn(`WARN  ${w}`);
    for (const e of errors) console.error(`ERROR ${e}`);
    console.log(errors.length ? `retail star ranking: ${errors.length} error(s)` : `retail star ranking: ok (${state?.status ?? 'none'})`);
    process.exit(errors.length ? 1 : 0);
  }
  const cohort = loadCohort();
  if (args.discover) {
    const known = new Set(cohort.owners.flatMap((o) => o.repos.map((r) => `${o.owner}/${r.repo}`.toLowerCase())));
    const seen = new Map();
    for (const q of cohort.discovery) {
      for (const r of gh('search', 'repos', q, '--sort', 'stars', '--limit', '15', '--json', 'fullName,stargazersCount,description,isFork')) {
        if (!r.isFork && !known.has(r.fullName.toLowerCase()) && r.stargazersCount > 0) seen.set(r.fullName, r);
      }
    }
    console.log(`Candidates not in the cohort (${seen.size}); review each by the cohort rules before adding:`);
    for (const r of [...seen.values()].sort((a, b) => b.stargazersCount - a.stargazersCount)) console.log(`${r.stargazersCount}\t${r.fullName}\t${(r.description ?? '').slice(0, 80)}`);
    process.exit(0);
  }
  const at = new Date().toISOString();
  const stars = new Map();
  for (const o of cohort.owners) for (const r of o.repos) {
    try { stars.set(`${o.owner}/${r.repo}`, gh('api', `repos/${o.owner}/${r.repo}`).stargazers_count); } catch { stars.set(`${o.owner}/${r.repo}`, null); }
  }
  const result = { snapshotAt: at, ...rank(cohort, (o, r) => stars.get(`${o}/${r}`)) };
  const label = result.draft ? `DRAFT (${result.pending} repos need review; cohort reviewed: ${cohort.reviewed}, coverage: ${cohort.coverage})` : `reviewed (${cohort.review?.date ?? ''}), coverage: ${cohort.coverage}`;
  const lines = [`# Retail / accounting GitHub star ranking — ${at.slice(0, 10)} — ${label}`, '', `Method ${result.methodologyVersion}: docs/RETAIL-LEADERSHIP.md §5 · cohort registry/retail-star-cohort.json · snapshot ${at}`, '', '| Rank | Owner | Eligible stars | Counted repos | Needs review |', '| --- | --- | --- | --- | --- |',
    // A draft shows no rank number, so it cannot be quoted as one.
    ...result.rows.map((r) => `| ${result.draft || !r.rank ? "—" : r.rank} | ${r.owner} | ${r.total} | ${r.counted.join(', ') || '—'} | ${r.pending.join(', ') || '—'} |`), '',
    result.draft ? 'A draft is not a ranking: no public rank claim may cite it, and retailLeadership stays owner_reported.' : `Reviewed snapshot: cite it with its date and link (docs/RETAIL-LEADERSHIP.md §5).${cohort.coverage === 'complete' ? '' : ' Coverage is the surveyed set, not every Vietnamese account: say "in the surveyed set" / "trong tập khảo sát".'}`,
    ...(cohort.review ? ['', `Review: ${cohort.review.mode}`, '', `Coverage: ${cohort.review.coverage}`] : [])];
  console.log(lines.join('\n'));
  if (args.write) {
    const dir = join(ROOT, 'reports', 'retail-star-ranking');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, `snapshot-${at.slice(0, 10)}.json`), JSON.stringify(result, null, 2) + '\n');
    writeFileSync(join(dir, 'README.md'), lines.join('\n') + '\n');
    console.log(`wrote ${dir}`);
  }
}
