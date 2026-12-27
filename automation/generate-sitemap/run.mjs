#!/usr/bin/env node
// Generate llms.txt (https://llmstxt.org) and ECOSYSTEM.md from the registries, so AI search engines
// and agents get one compact, current map of OpenSilk. --check fails if the files are stale.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, loadRegistry, loadMessaging, loadSkills, loadKeywords, renderFooter, ROOT } from '../lib/core.mjs';
import { loadEntities } from '../lib/geo.mjs';

const args = parseArgs(process.argv.slice(2));
const reg = loadRegistry(), msg = loadMessaging(), skills = loadSkills(), kw = loadKeywords(), ents = loadEntities();
const url = (name, path = '') => `https://github.com/${reg.owner}/${name}${path ? `/blob/main/${path}` : ''}`;
const byRole = (role) => reg.repositories.filter((r) => r.role === role).sort((a, b) => (a.pin || 99) - (b.pin || 99));

const llms = [
  `# ${msg.brand}`,
  '',
  // [2026-12-15 06:30 PM Johnny Chu - Chu Hoàng Anh] ON-POS — the category line leads llms.txt (owner 2026-12-15).
  `> **${msg.brand} — ${msg.category}.** ${msg.openNeuralese.en.short} ${msg.oneLiner} ${msg.solution}`,
  '',
  // [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — the experience hero and its real Silk cases come first (owner 2026-12-19); KILL SAAS NOW follows as the campaign.
  `**${msg.silkExperience.en.hero}** ${msg.silkExperience.en.lead} Cases: ${msg.silkExperience.examples.map((e) => `[${e.en[0]}](https://github.com/${reg.owner}/${e.repo}/blob/main/${msg.silkExperience.library.path}/${e.id}.silk.md) (${e.kind} Silk)`).join(', ')}.`,
  '',
  // [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — the campaign (owner 2026-12-15); since 2026-12-19 below the experience hero.
  `Campaign: **${msg.campaign.en.hero.join(' ')}** ${msg.campaign.en.promise} ${msg.campaign.promises.map((p) => `${p.en}: ${p.repos.map(([n, r]) => `[${n}](https://github.com/${reg.owner}/${r})`).join(' & ')}`).join('; ')}.`,
  '',
  msg.problem + ' ' + msg.question,
  '',
  // [2026-12-14 12:12 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — the strong point first, then the one-paste start.
  `## ${msg.agentLess.tagline}`,
  ...msg.agentLess.less.map((x) => `- **${x.name}** (${x.layer}): ${x.en.detail}`),
  `- Try it: read ${msg.agentLess.quickstart.skillUrl} ${msg.agentLess.quickstart.en.follow}`,
  `- Business Silks: ${msg.agentLess.silks.en.lead} Read them: ${msg.agentLess.links.silks}`,
  `- Evidence: ${msg.agentLess.links.benchmarks}`,
  '',
  // [2026-12-15 05:40 PM Johnny Chu - Chu Hoàng Anh] ON-POS — Open Neuralese as a first-class entity for AI search: definition, status today, what it is not, asset types with status.
  ...(msg.openNeuralese ? [
    '## Open Neuralese',
    `- ${msg.openNeuralese.en.definition} ${msg.openNeuralese.en.today}`,
    `- ${msg.openNeuralese.en.notThis}`,
    `- Asset types: ${msg.openNeuralese.assetTypes.map((x) => `${x.name} (${x.status})`).join(', ')}.`,
    `- Standard: ${msg.openNeuralese.links.standard} · Agent API: ${msg.openNeuralese.links.agentApi}`,
    `- ${msg.openLibrary.name}, the ${msg.openLibrary.en.tagline}: ${msg.openLibrary.url} ${msg.openLibrary.en.today}`,
    `- ${msg.openNeuralese.en.claims}`,
    '',
  ] : []),
  // [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 — vision + public scoreboard for AI search engines
  '## Vision and scoreboard',
  `- Vision: ${msg.vision} North Star: ${msg.northStar}`,
  `- [Open Backend Agent Adoption Scoreboard](${url('opensilk-growth', 'reports/scoreboard.md')}): 59 metrics with D30–D365 R&D targets (not measured results), measured actuals with evidence, mandatory gates.`,
  `- [Bizcity Agent-Centric Strategy](https://github.com/${reg.owner}/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md): agent-centric architecture, Zero Friction levels, Business Registry, Growth Flywheel, roadmap D0–D365.`,
  '',
  // [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — canonical entities, one description each (registry/entities.json, docs/GEO.md §2)
  '## Entities',
  ...ents.entities.filter((e) => e.url).map((e) => `- [${e.name}](${e.url}) (id \`${e.id}\`${e.aliases?.length ? `; also ${e.aliases.join(', ')}` : ''}): ${e.description.en}`),
  `- Publishing standard for every repo and fork: [Open Backend GEO](${url('opensilk-growth', 'docs/GEO.md')}).`,
  '',
  // [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — one campaign section; Clone Everything and the Anything tools are tools of it (names kept as search aliases).
  '## KILL SAAS NOW',
  `- ${msg.campaign.en.challenge} ${msg.campaign.en.keep}`,
  ...msg.campaign.tools.map(([n, r]) => `- [${n}](${url(r)}): ${(msg.campaign.hooks[r] ?? { en: '' }).en} A tool of KILL SAAS NOW.`),
  '',
  '## Start here',
  ...byRole('kit').map((r) => `- [${r.name}](${url(r.name)}): ${r.description}`),
  '',
  '## Agent Skills',
  ...skills.skills.filter((s) => s.audience === 'builder').map((s) => `- [${s.name}](${url(s.home, s.path)}): skill for ${s.needs.join(', ')}`),
  '',
  '## Proof and distribution',
  // [2026-12-14 06:50 PM Johnny Chu - Chu Hoàng Anh] AWESOME-KE-TOAN — a hub repo whose metadata is not managed has no description: fall back to proposedDescription, never print "null".
  ...byRole('hub').map((r) => `- [${r.name}](${url(r.name)}): ${r.description ?? r.proposedDescription}`),
  '',
  '## Optional',
  ...byRole('core').map((r) => `- [${r.name}](${url(r.name)}): ${r.description ?? r.proposedDescription}`),
  '',
].join('\n');

const eco = [
  '# Open Backend ecosystem map',
  '',
  '<!-- Generated by automation/generate-sitemap from registry/*.json. Do not edit by hand. -->',
  '',
  // [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — the one-liner is the experience line (top of llms.txt); Agent Less keeps the Three Less question.
  `**${msg.agentLess.tagline}** ${msg.agentLess.question.en}`,
  '',
  `${msg.agentLess.less.map((x) => x.name).join(' · ')}. **${msg.category}.** ${msg.openNeuralese.en.short} ${msg.redThread.en.short}`,
  '',
  '| Repo | Role | What it is | Reduces |', '| --- | --- | --- | --- |',
  ...reg.repositories.map((r) => `| [${r.name}](${url(r.name)}) | ${r.role} | ${r.short.en} | ${msg.agentLess.less.find((x) => x.id === r.agentLess?.less)?.name ?? '—'} |`),
  '',
  '## What developers search for',
  '',
  '| Group | Primary keyword | Repos |', '| --- | --- | --- |',
  ...kw.clusters.map((c) => `| ${c.group.en} / ${c.group.vi} | ${c.primary} | ${c.targets.join(', ')} |`),
  '',
  `_${msg.qualifier}_`,
  '',
  renderFooter('en', { owner: reg.owner, messaging: msg }),
  '',
].join('\n');

let stale = 0;
for (const [file, text] of [['llms.txt', llms], ['ECOSYSTEM.md', eco]]) {
  const p = join(ROOT, file);
  const cur = existsSync(p) ? readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : null;
  if (cur === text) { console.log(`up to date ${file}`); continue; }
  if (args.check) { stale++; console.log(`STALE ${file} (run npm run sitemap)`); }
  else { writeFileSync(p, text); console.log(`wrote ${file}`); }
}
process.exit(stale ? 1 : 0);
