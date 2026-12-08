// [2026-12-08 08:02 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — the fixed prompt suite of docs/GEO.md §9 (registry/geo-prompts.json):
// load it, check it stays non-brand, and turn it into newline batches that NiubiGEO's Keyword Monitoring imports.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './core.mjs';

export const loadPrompts = (root = ROOT) => JSON.parse(readFileSync(join(root, 'registry', 'geo-prompts.json'), 'utf8'));

// Every suite rule that makes months comparable. Returns a list of problems (empty = ok).
export function checkPrompts(suite) {
  const problems = [];
  const names = [...suite.detect.names, ...suite.detect.urls].map((s) => s.toLowerCase());
  const seen = new Set();
  for (const [group, langs] of [['nonBrand', suite.nonBrand], ['brand', suite.brand]]) {
    for (const [lang, list] of Object.entries(langs)) {
      for (const p of list) {
        const where = `${group}.${lang}: "${p.text.slice(0, 60)}"`;
        if (!suite.categories.includes(p.category)) problems.push(`${where} has unknown category ${p.category}`);
        if (group === 'nonBrand' && p.category === 'brand') problems.push(`${where} is a brand prompt inside nonBrand`);
        if (group === 'nonBrand' && names.some((n) => p.text.toLowerCase().includes(n))) problems.push(`${where} names a project entity`);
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
  out['aliases.txt'] = suite.detect.names.join('\n') + '\n';
  return out;
}
