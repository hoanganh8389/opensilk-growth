#!/usr/bin/env node
// Write the canonical value statement and ecosystem table into a repo's README.md / README.vi.md.
// The blocks are generated from brand/messaging.json + registry/repositories.json, between
// <!-- opensilk:<kind>:start --> / <!-- opensilk:<kind>:end --> markers. Edit the JSON, not the block.
//   node automation/readme-blocks/run.mjs --repo opensilk-crm-kit --dir ../opensilk-crm-kit          # dry run: prints diff summary
//   node automation/readme-blocks/run.mjs --repo opensilk-crm-kit --dir ../opensilk-crm-kit --write
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, loadRegistry, findRepo, renderBlock, applyBlock, langOf } from '../lib/core.mjs';

const args = parseArgs(process.argv.slice(2));
if (!args.repo || !args.dir) { console.error('usage: --repo <name> --dir <path> [--write]'); process.exit(2); }
const registry = loadRegistry();
// Unregistered repositories (the owner's other repos) only get the blocks named in --blocks (e.g. footer).
const repo = findRepo(args.repo, registry) ?? (args.blocks ? { name: args.repo } : null);
if (!repo) { console.error(`${args.repo} is not in registry/repositories.json (pass --blocks footer for an unregistered repo)`); process.exit(2); }
const kinds = args.blocks ? String(args.blocks).split(',') : registry.profiles[repo.role].blocks;
const hasVi = existsSync(join(args.dir, 'README.vi.md'));

let changed = 0;
for (const file of ['README.md', 'README.vi.md']) {
  const p = join(args.dir, file);
  if (!existsSync(p)) continue;
  const before = readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  let after = before;
  for (const kind of kinds) after = applyBlock(after, kind, renderBlock(kind, (kind === 'footer' || kind === 'contact') && file === 'README.md' && !hasVi ? 'both' : langOf(file), repo.name, { registry }));
  if (after !== before) {
    changed++;
    console.log(`${args.write ? 'updated' : 'would update'} ${file}`);
    if (args.write) writeFileSync(p, after);
  } else console.log(`up to date ${file}`);
}
process.exit(!args.write && changed && args.check ? 1 : 0);
