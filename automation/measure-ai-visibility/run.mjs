#!/usr/bin/env node
// Measure discoverability for every keyword in registry/keywords.json.
// 1. GitHub search rank (automatic): best position of any owner repo in /search/repositories.
// 2. AI answer engines (manual): writes a checklist of prompts; fill in which engines cite OpenSilk.
//   node automation/measure-ai-visibility/run.mjs                 # primary keywords only
//   node automation/measure-ai-visibility/run.mjs --supporting    # also supporting phrases (slower: search API = 30 req/min)
// Writes reports/visibility-<date>.json and .md.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, loadRegistry, loadKeywords, gh, ROOT } from '../lib/core.mjs';

const args = parseArgs(process.argv.slice(2));
const reg = loadRegistry();
const phrases = loadKeywords().clusters.flatMap((c) => [{ cluster: c.id, phrase: c.primary, primary: true }, ...(args.supporting ? c.supporting.map((p) => ({ cluster: c.id, phrase: p, primary: false })) : [])]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const rows = [];
for (const p of phrases) {
  const res = await gh(`/search/repositories?q=${encodeURIComponent(p.phrase)}&per_page=100`);
  const items = res?.items ?? [];
  const idx = items.findIndex((i) => i.owner?.login?.toLowerCase() === reg.owner.toLowerCase());
  rows.push({ ...p, total: res?.total_count ?? 0, rank: idx < 0 ? null : idx + 1, repo: idx < 0 ? null : items[idx].name });
  console.log(`${idx < 0 ? '  -' : String(idx + 1).padStart(3)}  ${p.phrase}${idx < 0 ? '' : '  → ' + items[idx].name}  (${res?.total_count ?? 0} results)`);
  await sleep(2200);
}

const date = new Date().toISOString().slice(0, 10);
mkdirSync(join(ROOT, 'reports'), { recursive: true });
writeFileSync(join(ROOT, 'reports', `visibility-${date}.json`), JSON.stringify({ date, github: rows }, null, 2) + '\n');
const md = [
  `# Visibility — ${date}`, '',
  '## GitHub search rank', '', '| Keyword | Cluster | Rank (top 100) | Repo | Results |', '| --- | --- | --- | --- | --- |',
  ...rows.map((r) => `| ${r.phrase} | ${r.cluster} | ${r.rank ?? '—'} | ${r.repo ?? ''} | ${r.total} |`), '',
  '## AI answer engines (fill in by hand)', '',
  // [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — record per response so docs/GEO.md §9 rates (mention, recommendation, citation, claim accuracy) have a numerator and a denominator.
  'Ask each prompt in a fresh chat, once with web search on and once off; 3 runs per prompt per model when budget allows. Per cell write `M` mentioned, `R` recommended, `C` cites a project URL, `x/y` correct claims / assessed claims, `-` not mentioned. Note model + version.', '',
  '| Prompt | Search | ChatGPT | Claude | Perplexity | Gemini | Copilot |', '| --- | --- | --- | --- | --- | --- | --- |',
  ...rows.filter((r) => r.primary).flatMap((r) => ['on', 'off'].map((s) => `| How do I ${r.phrase.charAt(0).toLowerCase() + r.phrase.slice(1)}? | ${s} |  |  |  |  |  |`)), '',
  'Rates (docs/GEO.md §9): mention = M / eligible responses · recommendation = R / eligible · citation = C / eligible · claim accuracy = Σx / Σy. Report numerator, denominator and last month.', '',
].join('\n');
writeFileSync(join(ROOT, 'reports', `visibility-${date}.md`), md);
console.log(`\nwrote reports/visibility-${date}.md`);
