#!/usr/bin/env node
// Find public repos of the owner that look like part of OpenSilk but are not in the registry,
// and registered repos that are missing or private on GitHub.
//   node automation/discover-repositories/run.mjs [--json]
import { parseArgs, loadRegistry, gh } from '../lib/core.mjs';

const args = parseArgs(process.argv.slice(2));
const registry = loadRegistry();
// [2026-12-27 10:29 PM Johnny Chu - Chu Hoàng Anh] OBM-G6 — a renamed repo is known by its canonical key, its GitHub name and its aliases
const known = new Set(registry.repositories.flatMap((r) => [r.name, r.github, ...(r.aliases ?? [])].filter(Boolean)));
const repos = [];
for (let page = 1; page < 20; page++) {
  const batch = await gh(`/users/${registry.owner}/repos?per_page=100&type=owner&page=${page}`);
  if (!batch?.length) break;
  repos.push(...batch);
}
const signal = /opensilk|open-silk|bizcity open|@bizcity\//i;
const candidates = repos
  .filter((r) => !r.fork && !r.private && !known.has(r.name))
  .filter((r) => signal.test(`${r.name} ${r.description ?? ''} ${(r.topics ?? []).join(' ')}`))
  .map((r) => ({ name: r.name, description: r.description, topics: r.topics }));
const byName = new Map(repos.map((r) => [r.name, r]));
const missing = [...known].filter((n) => !byName.has(n));
const priv = [...known].filter((n) => byName.get(n)?.private);

const out = { unregisteredCandidates: candidates, registeredButMissing: missing, registeredButPrivate: priv };
if (args.json) console.log(JSON.stringify(out, null, 2));
else {
  console.log(`Public repos scanned: ${repos.filter((r) => !r.private).length}`);
  console.log(`Unregistered Open Backend-looking repos: ${candidates.map((c) => c.name).join(', ') || 'none'}`);
  console.log(`Registered but not on GitHub: ${missing.join(', ') || 'none'}`);
  console.log(`Registered but private: ${priv.join(', ') || 'none'}`);
}
