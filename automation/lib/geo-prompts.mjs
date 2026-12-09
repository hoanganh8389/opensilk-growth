// [2026-12-08 08:02 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — the fixed prompt suite of docs/GEO.md §9 (registry/geo-prompts.json):
// load it, check it stays non-brand, and turn it into newline batches that NiubiGEO's Keyword Monitoring imports.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './core.mjs';

export const loadPrompts = (root = ROOT) => JSON.parse(readFileSync(join(root, 'registry', 'geo-prompts.json'), 'utf8'));

// [2026-12-09 10:58 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-B — extra suites (suite.suites.<name>) are measured next to the core 50
// with their own version and start date, so adding one never breaks the core baseline.
export const extraSuites = (suite) => Object.entries(suite.suites ?? {}).filter(([k]) => !k.startsWith('_'));

// Every suite rule that makes months comparable. Returns a list of problems (empty = ok).
export function checkPrompts(suite) {
  const problems = [];
  const names = [...suite.detect.names, ...suite.detect.urls].map((s) => s.toLowerCase());
  const seen = new Set();
  const groups = [['nonBrand', suite.nonBrand], ['brand', suite.brand]];
  for (const [name, x] of extraSuites(suite)) {
    if (!Number.isInteger(x.version) || x.version < 1) problems.push(`suites.${name} needs an integer version`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x.since ?? '')) problems.push(`suites.${name} needs since (YYYY-MM-DD)`);
    if (!Object.values(x.nonBrand ?? {}).flat().length) problems.push(`suites.${name} has no nonBrand prompts`);
    groups.push([`suites.${name}.nonBrand`, x.nonBrand ?? {}], [`suites.${name}.brand`, x.brand ?? {}]);
  }
  for (const [group, langs] of groups) {
    const nonBrand = group.endsWith('nonBrand');
    for (const [lang, list] of Object.entries(langs)) {
      for (const p of list) {
        const where = `${group}.${lang}: "${p.text.slice(0, 60)}"`;
        if (!suite.categories.includes(p.category)) problems.push(`${where} has unknown category ${p.category}`);
        if (nonBrand && p.category === 'brand') problems.push(`${where} is a brand prompt inside nonBrand`);
        if (nonBrand && names.some((n) => p.text.toLowerCase().includes(n))) problems.push(`${where} names a project entity`);
        const key = p.text.trim().toLowerCase();
        if (seen.has(key)) problems.push(`${where} is a duplicate`);
        seen.add(key);
      }
    }
  }
  const nonBrand = Object.values(suite.nonBrand).flat().length;
  if (nonBrand !== 50) problems.push(`nonBrand has ${nonBrand} prompts, docs/GEO.md §9 fixes the suite at 50`);
  return problems;
}

// One newline-separated batch per language and category, plus the brand names to configure as aliases.
export function niubigeoBatches(suite) {
  const out = {};
  for (const [group, langs] of [['nonBrand', suite.nonBrand], ['brand', suite.brand]]) {
    for (const [lang, list] of Object.entries(langs)) {
      for (const p of list) {
        const file = `${lang}-${p.category}.txt`;
        out[file] = (out[file] ?? '') + p.text + '\n';
      }
    }
  }
  // Extra suites go to their own files (<suite>-<lang>-<category>.txt) so each keeps its own baseline in NiubiGEO.
  for (const [name, x] of extraSuites(suite)) {
    for (const langs of [x.nonBrand ?? {}, x.brand ?? {}]) {
      for (const [lang, list] of Object.entries(langs)) {
        for (const p of list) {
          const file = `${name}-${lang}-${p.category}.txt`;
          out[file] = (out[file] ?? '') + p.text + '\n';
        }
      }
    }
  }
  out['aliases.txt'] = suite.detect.names.join('\n') + '\n';
  return out;
}
