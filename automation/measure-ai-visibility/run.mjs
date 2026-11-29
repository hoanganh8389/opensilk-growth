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
  'Ask each prompt in a fresh chat with web search on. Mark ✓ when the answer names or links an OpenSilk repo.', '',
  '| Prompt | ChatGPT | Claude | Perplexity | Gemini | Copilot |', '| --- | --- | --- | --- | --- | --- |',
  ...rows.filter((r) => r.primary).map((r) => `| How do I ${r.phrase.charAt(0).toLowerCase() + r.phrase.slice(1)}? |  |  |  |  |  |`), '',
].join('\n');
writeFileSync(join(ROOT, 'reports', `visibility-${date}.md`), md);
console.log(`\nwrote reports/visibility-${date}.md`);
