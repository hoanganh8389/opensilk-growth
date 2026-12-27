#!/usr/bin/env node
// Push description + topics from registry/repositories.json to GitHub. Dry run unless --apply.
// Only fields with manage.<field> = true are touched; topics are merged (existing extra topics are kept).
//   node automation/sync-metadata/run.mjs --all
//   node automation/sync-metadata/run.mjs --repo opensilk-crm-kit --apply
// Needs a token with repo admin rights: GITHUB_TOKEN / GH_TOKEN, or `gh auth login`.
import { parseArgs, loadRegistry, gh, topicsFor, canonicalName, githubName } from '../lib/core.mjs';

const args = parseArgs(process.argv.slice(2));
const registry = loadRegistry();
const repos = args.all ? registry.repositories : registry.repositories.filter((r) => r.name === canonicalName(args.repo, registry));
// [2026-12-27 10:29 PM Johnny Chu - Chu Hoàng Anh] OBM-G6 — metadata is read and written on the GitHub name
if (!repos.length) { console.error('usage: --repo <name> | --all  [--apply]'); process.exit(2); }

let failures = 0;
for (const repo of repos) {
  const path = `/repos/${registry.owner}/${githubName(repo.name, registry)}`;
  const meta = await gh(path);
  if (!meta) { console.log(`skip ${repo.name}: not on GitHub yet`); continue; }
  const plan = [];
  if (repo.manage?.description && repo.description && meta.description !== repo.description) {
    if (repo.description.length > 350) { console.error(`${repo.name}: registry description > 350 chars`); failures++; continue; }
    plan.push(['description', meta.description, repo.description]);
  }
  let topics = null;
  if (repo.manage?.topics) {
    const want = topicsFor(repo, registry);
    const merged = [...new Set([...want, ...(meta.topics ?? [])])].slice(0, 20);
    if (want.some((t) => !(meta.topics ?? []).includes(t))) { topics = merged; plan.push(['topics', (meta.topics ?? []).join(','), merged.join(',')]); }
  }
  if (!plan.length) { console.log(`ok   ${repo.name}`); continue; }
  for (const [field, from, to] of plan) console.log(`${args.apply ? 'set ' : 'plan'} ${repo.name}.${field}\n     from: ${from ?? '∅'}\n     to:   ${to}`);
  if (!args.apply) continue;
  try {
    if (plan.some(([f]) => f === 'description')) await gh(path, { method: 'PATCH', body: { description: repo.description } });
    if (topics) await gh(`${path}/topics`, { method: 'PUT', body: { names: topics } });
  } catch (e) { console.error(`FAIL ${repo.name}: ${e.message}`); failures++; }
}
if (!args.apply) console.log('\n(dry run — add --apply to write)');
process.exit(failures ? 1 : 0);
