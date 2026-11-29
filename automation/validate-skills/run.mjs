#!/usr/bin/env node
// Validate SKILL.md files and check mirrors.
//   node automation/validate-skills/run.mjs --dir ../opensilk-crm-kit       # every skills/*/SKILL.md in a checkout
//   node automation/validate-skills/run.mjs --mirrors --root ..             # home vs mirror copies must be identical
//   node automation/validate-skills/run.mjs --mirrors --root .. --fix       # copy home → mirrors
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { parseArgs, loadSkills, ROOT } from '../lib/core.mjs';
import { checkSkill } from '../lib/audit.mjs';

const args = parseArgs(process.argv.slice(2));
const norm = (s) => s.replace(/\r\n/g, '\n');
let errors = 0;

if (args.dir || !args.mirrors) {
  const dir = args.dir ?? ROOT;
  const skillsDir = join(dir, 'skills');
  const names = existsSync(skillsDir) ? readdirSync(skillsDir).filter((n) => existsSync(join(skillsDir, n, 'SKILL.md'))) : [];
  if (!names.length) { console.error(`no skills/*/SKILL.md under ${dir}`); process.exit(1); }
  for (const n of names) {
    const path = `skills/${n}/SKILL.md`;
    const f = checkSkill(path, readFileSync(join(dir, path), 'utf8'));
    errors += f.filter((x) => x.level === 'error').length;
    console.log(f.length ? f.map((x) => `${x.level === 'error' ? 'ERROR' : 'warn '} ${path}: ${x.message}`).join('\n') : `ok    ${path}`);
  }
}

if (args.mirrors) {
  const root = args.root ?? join(ROOT, '..');
  for (const s of loadSkills().skills) {
    const home = join(root, s.home, s.path);
    if (!existsSync(home)) { console.log(`skip  ${s.name}: no local ${s.home}`); continue; }
    for (const m of s.mirrors) {
      const mirror = join(root, m, s.path);
      const same = existsSync(mirror) && norm(readFileSync(mirror, 'utf8')) === norm(readFileSync(home, 'utf8'));
      if (same) { console.log(`ok    ${s.name}: ${m} matches ${s.home}`); continue; }
      if (args.fix && existsSync(join(root, m))) {
        mkdirSync(dirname(mirror), { recursive: true });
        writeFileSync(mirror, norm(readFileSync(home, 'utf8')));
        console.log(`fixed ${s.name}: copied ${s.home} → ${m}`);
      } else { errors++; console.log(`ERROR ${s.name}: ${m} differs from ${s.home} (run with --fix)`); }
    }
  }
}
process.exit(errors ? 1 : 0);
