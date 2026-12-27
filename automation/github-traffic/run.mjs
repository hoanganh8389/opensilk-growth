#!/usr/bin/env node
// [2026-12-27 06:34 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-2 — collect GitHub Traffic (views, clones, referrers, paths) for every registered repo
//   and keep the history beyond GitHub's 14-day window: reports/history/github-traffic/<repo>.json (opensilk_github_traffic@1, UTC).
//   Needs a token with push access to each repo (traffic is private to maintainers): TRAFFIC_TOKEN, else GITHUB_TOKEN / gh auth.
//   A repo the token cannot read is reported as `unavailable` and its history is left untouched — never written as zeros.
//   node automation/github-traffic/run.mjs [--repo <name>] [--dry-run] [--check]
//   --check: exit 1 when any history is stale (> 36 h) — UNKNOWN freshness is reported, not hidden.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gh, githubToken, loadRegistry, parseArgs, canonicalName, githubName } from '../lib/core.mjs';
import { fetchRecord, freshness, mergeHistory } from '../lib/github-traffic.mjs';

const args = parseArgs(process.argv.slice(2));
const registry = loadRegistry();
const owner = registry.owner;
const DIR = 'reports/history/github-traffic';
// [2026-12-27 10:29 PM Johnny Chu - Chu Hoàng Anh] OBM-G6 — history stays keyed by the canonical name; the API is called on the GitHub name
const repos = registry.repositories.map((r) => r.name).filter((n) => !args.repo || n === canonicalName(args.repo, registry));
const now = new Date().toISOString();
const read = (name) => { const p = join(DIR, `${name}.json`); return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null; };

if (args.check) {
  let bad = 0;
  for (const name of repos) {
    const f = freshness(read(name), now);
    if (f.stale) { bad += 1; console.log(`STALE ${name}: ${f.hours === null ? 'no history (UNKNOWN)' : `${f.hours} h since last fetch`}`); }
  }
  console.log(`github-traffic: ${repos.length - bad}/${repos.length} fresh`);
  process.exit(bad ? 1 : 0);
}

const token = process.env.TRAFFIC_TOKEN || githubToken();
if (!token) { console.log('SKIP: no token (TRAFFIC_TOKEN / GITHUB_TOKEN / gh auth). Nothing written.'); process.exit(0); }
const get = async (name, part) => {
  try { return await gh(`/repos/${owner}/${githubName(name, registry)}/traffic/${part}`, { token }); } catch (e) { return { error: String(e.message).slice(0, 120) }; }
};

if (!args['dry-run']) mkdirSync(DIR, { recursive: true });
const summary = [];
for (const name of repos) {
  // [2026-12-27 06:38 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-2 — this repo is public: a private repo's traffic (paths, referrers) is never written here
  const meta = await gh(`/repos/${owner}/${githubName(name, registry)}`, { token }).catch(() => null);
  if (!meta || meta.private) { summary.push(`${name}: skipped (${meta ? 'private' : 'not found'})`); continue; }
  const [views, clones, referrers, paths] = await Promise.all(['views', 'clones', 'popular/referrers', 'popular/paths'].map((p) => get(name, p)));
  const failed = [views, clones].some((x) => !x || x.error);
  if (failed) { summary.push(`${name}: unavailable (${(views?.error ?? clones?.error ?? 'not found').split(':')[0]})`); continue; }
  const record = fetchRecord({ views, clones, referrers: Array.isArray(referrers) ? referrers : [], paths: Array.isArray(paths) ? paths : [] }, now);
  const merged = mergeHistory(read(name), record, name);
  if (!args['dry-run']) writeFileSync(join(DIR, `${name}.json`), `${JSON.stringify(merged, null, 1)}\n`);
  summary.push(`${name}: ${record.window.views} views / ${record.window.view_uniques} uniques, ${record.window.clones} clones / ${record.window.clone_uniques} unique cloners (14 d), ${merged.days.length} days kept`);
}
console.log(summary.join('\n'));
console.log(`github-traffic: ${repos.length} repos at ${now}${args['dry-run'] ? ' (dry run, nothing written)' : ''}`);
