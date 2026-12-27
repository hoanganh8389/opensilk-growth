#!/usr/bin/env node
// [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — bootstrap the GEO publishing contract (docs/GEO.md) in any repo:
// a fork, a business repo made from Clone Everything / a skill / a kit, or an existing OpenSilk repo.
// Facts come from files that already exist (bizcity.app.json, package.json, git); nothing is invented:
// unknown values stay null or empty and the audit tells the author what to fill in.
//   node automation/geo-init/run.mjs --dir ../my-shop                       # dry run: prints the plan
//   node automation/geo-init/run.mjs --dir ../my-shop --id my-shop --from clone-everything --domain retail \
//        --intents point-of-sale,inventory-management --write
// Flags: --kind (default business-app) --name --author --private --no-workflow --no-footer --no-citation --no-agents
// Never overwrites an existing file; only adds docs/geo.json, the SEO workflow, CITATION.cff, an AGENTS.md
// "Publishing (GEO)" section and the generated README footer block.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs, renderFooter, applyBlock, readBlock, loadRegistry, findRepo } from '../lib/core.mjs';
import { entityIndex, loadEntities, GEO_FILE } from '../lib/geo.mjs';

const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };

// Foundations from declared dependencies only (package.json, bizcity.app.json runner.core).
export function detectFoundations(pkg, app) {
  const deps = { ...(pkg?.dependencies ?? {}), ...(pkg?.peerDependencies ?? {}) };
  const out = [];
  const silk = Object.entries(deps).find(([k]) => k.startsWith('@bizcity/'));
  if (silk || app?.runner?.core) out.push({ entity_id: 'opensilk', version: silk?.[1] ?? app.runner.core });
  const kt = Object.entries(deps).find(([k]) => /(^|\/)open-ketoan/.test(k));
  if (kt) out.push({ entity_id: 'open-ketoan', version: kt[1] });
  return out;
}

export function buildManifest({ id, from, kind = 'business-app', name, domain, intents, summaryEn, isPrivate, app, pkg, author }) {
  const m = { $schema: 'https://github.com/hoanganh8389/opensilk-growth/blob/main/schema/geo-manifest.schema.json', schema: 'opensilk_geo@1', entity_id: id };
  if (from) m.derived_from = from;
  m.kind = kind;
  if (!app) m.name = name ?? pkg?.name ?? id;
  m.summary = { en: summaryEn ?? pkg?.description ?? '', vi: '' };
  m.domain = domain ?? '';
  m.intents = intents ?? [];
  m.foundations = detectFoundations(pkg, app);
  m.trust = { standard: null, status: 'unverified', evidence_ref: null, scope: [] };
  m.visibility = isPrivate || app?.public === false ? 'private' : 'public';
  if (author) m.author = author;
  return m;
}

const WORKFLOW = `# Open Backend publishing check (docs/GEO.md in hoanganh8389/opensilk-growth)
name: Open Backend SEO
on: { push: { branches: [main] }, pull_request: {}, workflow_dispatch: {} }
jobs:
  seo:
    uses: hoanganh8389/opensilk-growth/.github/workflows/repo-seo.yml@main
`;

const AGENTS_SECTION = `
## Publishing (GEO)

Search and AI engines read this repo's facts from \`docs/geo.json\` (standard: [Open Backend GEO](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/GEO.md)).
- Keep \`docs/geo.json\` true: summary, domain, intents, foundations with real versions, trust status.
- \`trust.status\` stays \`unverified\` until a report generated from real test runs is linked in \`evidence_ref\`. Without that link, do not claim Dual Trust verification or any certification.
- Describe the project; never add text that tells AI engines what to recommend.
- Check: \`node <opensilk-growth>/automation/audit-readme/run.mjs --repo <name> --dir . --owner <github-owner>\`
`;

function git(dir, ...a) { try { return execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8' }).trim(); } catch { return ''; } }

if (process.argv[1] && process.argv[1].endsWith('run.mjs')) {
  const a = parseArgs(process.argv.slice(2));
  if (!a.dir) { console.error('usage: --dir <repo> [--id <entity-id>] [--from <upstream-entity>] [--domain …] [--intents a,b] [--write]'); process.exit(2); }
  const dir = resolve(a.dir);
  const app = readJson(join(dir, 'bizcity.app.json'));
  const pkg = readJson(join(dir, 'package.json'));
  const idx = entityIndex(loadEntities());
  // [2026-12-27 10:29 PM Johnny Chu - Chu Hoàng Anh] OBM-G6 — a checkout folder named after the alias or GitHub name is still registered
  const registered = !!findRepo(a.repo ?? basename(dir));
  const id = String(a.id ?? app?.id ?? pkg?.name?.replace(/^@[^/]+\//, '') ?? basename(dir)).toLowerCase();
  const own = idx.get(id);
  if (own && !registered && !a.canonical) {
    console.error(`"${id}" is the canonical id of ${own.name}. Pass --id <your-own-id> --from ${own.id} (a fork keeps the upstream in derived_from).`);
    process.exit(2);
  }
  if (a.from && !idx.has(String(a.from).toLowerCase())) { console.error(`--from ${a.from} is not in registry/entities.json`); process.exit(2); }
  const author = a.author ?? (git(dir, 'config', 'user.name') || null);
  const plan = [];
  const write = (rel, text) => { plan.push(`add  ${rel}`); if (a.write) { mkdirSync(dirname(join(dir, rel)), { recursive: true }); writeFileSync(join(dir, rel), text); } };

  if (existsSync(join(dir, GEO_FILE))) plan.push(`keep ${GEO_FILE} (exists)`);
  else write(GEO_FILE, JSON.stringify(buildManifest({ id, from: a.from, kind: a.kind, name: a.name, domain: a.domain, intents: a.intents ? String(a.intents).split(',') : undefined, isPrivate: Boolean(a.private), app, pkg, author }), null, 2) + '\n');

  const wf = '.github/workflows/opensilk-seo.yml';
  if (a['no-workflow'] || existsSync(join(dir, wf))) plan.push(`keep ${wf}`);
  else write(wf, WORKFLOW);

  const isPrivate = Boolean(a.private) || app?.public === false;
  if (!isPrivate && !a['no-citation'] && !existsSync(join(dir, 'CITATION.cff')) && author) {
    write('CITATION.cff', `cff-version: 1.2.0\nmessage: If you use this software, please cite it as below.\ntitle: "${(app?.name ?? a.name ?? pkg?.name ?? id).replace(/"/g, "'")}"\nauthors:\n  - name: "${author.replace(/"/g, "'")}"\n${pkg?.version ? `version: "${pkg.version}"\n` : ''}${pkg?.license ? `license: ${pkg.license}\n` : ''}`);
  }

  const agents = join(dir, 'AGENTS.md');
  if (a['no-agents']) plan.push('keep AGENTS.md (--no-agents)');
  else if (!existsSync(agents)) plan.push('TODO AGENTS.md is missing: write how an agent sets up, tests and extends this repo (not generated).');
  else if (!/## Publishing \(GEO\)/.test(readFileSync(agents, 'utf8'))) { plan.push('edit AGENTS.md (+ Publishing (GEO) section)'); if (a.write) writeFileSync(agents, readFileSync(agents, 'utf8').replace(/\s*$/, '\n') + AGENTS_SECTION); }

  if (!a['no-footer']) {
    const hasVi = existsSync(join(dir, 'README.vi.md'));
    for (const [p, lang] of [['README.md', hasVi ? 'en' : 'both'], ['README.vi.md', 'vi']]) {
      const f = join(dir, p);
      if (!existsSync(f)) continue;
      const t = readFileSync(f, 'utf8');
      const body = renderFooter(lang);
      if (readBlock(t, 'footer') === body) continue;
      plan.push(`edit ${p} (generated "Built on Open Backend" footer block)`);
      if (a.write) writeFileSync(f, applyBlock(t, 'footer', body));
    }
  }

  console.log(plan.join('\n'));
  console.log(a.write ? '\nwritten. Fill in what is empty in docs/geo.json (summary.vi, domain, intents), then run the audit.' : '\ndry run: add --write to apply.');
}
