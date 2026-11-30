#!/usr/bin/env node
// Create a new OpenSilk skill that already follows the growth standard, and register it.
//   node automation/new-skill/run.mjs --name opensilk-pos --home opensilk-erp-kit \
//        --needs pos,inventory --job "Build a POS (menu, tills, stock, end-of-day)" \
//        --uses "open-silk + open-ketoan" --when "the user wants a POS, a till, or retail checkout" [--root ..] [--dry-run]
// Writes <root>/<home>/skills/<name>/SKILL.md, adds it to registry/skills.json (mirror → opensilk-skills),
// then prints the remaining steps. Builder skills must live in a kit (they need its opensilk.json + tool).
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { parseArgs, loadRegistry, loadSkills, ROOT } from '../lib/core.mjs';
import { checkSkill, checkBuilderSkill } from '../lib/audit.mjs';

export function template({ name, job, uses, when }) {
  const description = `${job} on ${uses} instead of generating that infrastructure from scratch. Use when ${when}; maps the need to the kit's pinned, verified capabilities and builds only the business-specific part.`;
  const text = `---
name: ${name}
description: ${description}
---

# ${job}

The kit trusts exactly what \`<kit>/opensilk.json\` pins. Anything not in that file is unverified.

## 1. Plan (no writes)

\`\`\`bash
node <kit>/tools/opensilk.mjs plan --project <app> --need <need1,need2>
\`\`\`

Show the user: what is reused (with status), what is not available yet, what you will build, files affected, risks. **Wait for approval.**

## 2. Get the sources (after approval)

\`\`\`bash
node <kit>/tools/opensilk.mjs fetch --project <app> --dry-run
node <kit>/tools/opensilk.mjs fetch --project <app>
\`\`\`

Vendored sources are read-only reference. Read each source's \`AGENTS.md\` first, then only the files the plan lists.

## 3. Build the business part

- TODO: the rules specific to this domain (what the core already enforces, what you must not re-implement).
- Build \`customWork\` in the user's code; never patch a vendored source.

## 4. Verify and report

\`\`\`bash
node <kit>/tools/opensilk.mjs verify --project <app>
\`\`\`

Run the user's tests and report what passed, what failed and what is still "planned".

## Never

Invent packages, endpoints, account codes or commands; touch existing data or run migrations without approval; state token savings as measured (the 90% figure is a target).
`;
  return { text, description };
}

if (process.argv[1] && process.argv[1].endsWith('run.mjs')) {
  const a = parseArgs(process.argv.slice(2));
  const root = a.root ?? join(ROOT, '..');
  const need = ['name', 'home', 'job', 'uses', 'when', 'needs'].filter((k) => !a[k]);
  if (need.length) { console.error(`missing --${need.join(' --')}`); process.exit(2); }
  const reg = loadRegistry();
  const home = reg.repositories.find((r) => r.name === a.home);
  if (!home || home.role !== 'kit') { console.error(`--home must be a registered kit (got ${a.home})`); process.exit(2); }
  if (!/^opensilk-[a-z0-9-]+$/.test(a.name)) { console.error('name must be opensilk-<words> (lowercase, hyphens)'); process.exit(2); }
  const skills = loadSkills();
  if (skills.skills.some((s) => s.name === a.name)) { console.error(`${a.name} is already registered`); process.exit(2); }

  const { text } = template(a);
  const path = `skills/${a.name}/SKILL.md`;
  const problems = [...checkSkill(path, text), ...checkBuilderSkill(path, text)].filter((f) => f.level === 'error');
  if (problems.length) { console.error(problems.map((p) => p.message).join('\n')); process.exit(1); }
  const dest = join(root, a.home, path);
  if (existsSync(dest)) { console.error(`${dest} exists`); process.exit(2); }

  if (a['dry-run']) { console.log(text); process.exit(0); }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, text);
  skills.skills.push({ name: a.name, audience: 'builder', home: a.home, path, mirrors: ['opensilk-skills'], needs: a.needs.split(',') });
  writeFileSync(join(ROOT, 'registry', 'skills.json'), JSON.stringify(skills, null, 2) + '\n');
  console.log(`created ${dest}\nregistered ${a.name} in registry/skills.json\n
Next (see skills/skill-publishing):
  1. Replace the TODO in SKILL.md; keep description ≤ 600 chars and put the words users type in it.
  2. Add the need keys to ${a.home}/opensilk.json "needs" if they are new.
  3. npm run skills -- --fix   # mirror into opensilk-skills (also add the row to its README tables + KIT_OF in tools/install.mjs)
  4. Bump opensilk-skills .claude-plugin/plugin.json version, CHANGELOG in both repos.
  5. npm run sitemap && npm run audit
  6. After release: npx skills add hoanganh8389/opensilk-skills --list`);
}
