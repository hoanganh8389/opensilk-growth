#!/usr/bin/env node
// Measure discoverability for every keyword in registry/keywords.json.
// 1. GitHub search rank (automatic): best position of any owner repo in /search/repositories.
// 2. AI answer engines: the fixed prompt suite in registry/geo-prompts.json (docs/GEO.md §9).
//    Run it in NiubiGEO (self-hosted, https://github.com/Albert-Weasker/niubigeo) or by hand with the checklist below.
//   node automation/measure-ai-visibility/run.mjs                 # primary keywords only
//   node automation/measure-ai-visibility/run.mjs --supporting    # also supporting phrases (slower: search API = 30 req/min)
//   node automation/measure-ai-visibility/run.mjs --niubigeo      # only write reports/niubigeo/*.txt batches for Keyword Monitoring import
// Writes reports/visibility-<date>.json and .md.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, loadRegistry, loadKeywords, gh, ROOT } from '../lib/core.mjs';
import { loadPrompts, checkPrompts, niubigeoBatches } from '../lib/geo-prompts.mjs';

const args = parseArgs(process.argv.slice(2));
// [2026-12-08 08:03 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — the AI part reads the fixed suite; a broken suite stops the run so months stay comparable.
const suite = loadPrompts();
const problems = checkPrompts(suite);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

if (args.niubigeo) {
  const dir = join(ROOT, 'reports', 'niubigeo');
  mkdirSync(dir, { recursive: true });
  for (const [file, text] of Object.entries(niubigeoBatches(suite))) writeFileSync(join(dir, file), text);
  console.log(`wrote ${dir}: import each <lang>-<category>.txt as a batch with that category; aliases.txt = brand + aliases.`);
  process.exit(0);
}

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

const prompts = [...Object.values(suite.nonBrand).flat(), ...Object.values(suite.brand).flat()];
const date = new Date().toISOString().slice(0, 10);
mkdirSync(join(ROOT, 'reports'), { recursive: true });
writeFileSync(join(ROOT, 'reports', `visibility-${date}.json`), JSON.stringify({ date, github: rows }, null, 2) + '\n');
const md = [
  `# Visibility — ${date}`, '',
  '## GitHub search rank', '', '| Keyword | Cluster | Rank (top 100) | Repo | Results |', '| --- | --- | --- | --- | --- |',
  ...rows.map((r) => `| ${r.phrase} | ${r.cluster} | ${r.rank ?? '—'} | ${r.repo ?? ''} | ${r.total} |`), '',
  '## AI answer engines', '',
  // [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — record per response so docs/GEO.md §9 rates (mention, recommendation, citation, claim accuracy) have a numerator and a denominator.
  'Preferred: import `reports/niubigeo/*.txt` (`--niubigeo`) into NiubiGEO Keyword Monitoring and export its CSV. By hand: ask each prompt in a fresh chat, once with web search on and once off; 3 runs per prompt per model when budget allows. Per cell write `M` mentioned, `R` recommended, `C` cites a project URL, `x/y` correct claims / assessed claims, `-` not mentioned. Note model + version.', '',
  '| Prompt | Category | Search | ChatGPT | Claude | Perplexity | Gemini | Copilot |', '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...prompts.flatMap((p) => ['on', 'off'].map((s) => `| ${p.text} | ${p.category} | ${s} |  |  |  |  |  |`)), '',
  'Rates (docs/GEO.md §9): mention = M / eligible responses · recommendation = R / eligible · citation = C / eligible · claim accuracy = Σx / Σy. Report numerator, denominator and last month. Brand prompts measure recognition only and stay out of the non-brand rates.', '',
].join('\n');
writeFileSync(join(ROOT, 'reports', `visibility-${date}.md`), md);
console.log(`\nwrote reports/visibility-${date}.md`);
