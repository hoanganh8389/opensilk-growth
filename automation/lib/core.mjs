// Shared helpers for opensilk-growth automation. No dependencies; Node >= 22.12.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const readJson = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
export const loadRegistry = () => readJson('registry/repositories.json');
export const loadMessaging = () => readJson('brand/messaging.json');
export const loadKeywords = () => readJson('registry/keywords.json');
export const loadSkills = () => readJson('registry/skills.json');
export const loadSilks = () => readJson('registry/silk-inventory.json');

export function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { out._.push(a); continue; }
    const [k, v] = a.slice(2).split('=', 2);
    if (v !== undefined) out[k] = v;
    else if (argv[i + 1] && !argv[i + 1].startsWith('--')) out[k] = argv[++i];
    else out[k] = true;
  }
  return out;
}

export function findRepo(name, registry = loadRegistry()) {
  return registry.repositories.find((r) => r.name === name) ?? null;
}

export function topicsFor(repo, registry = loadRegistry()) {
  const all = [...registry.baseTopics, ...(repo.topics ?? [])];
  return [...new Set(all)].slice(0, 20);
}

// ---------- GitHub ----------
export function githubToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  try { return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim(); } catch { return null; }
}

export async function gh(path, { method = 'GET', body, raw = false, token = githubToken() } = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers: {
      accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
      'user-agent': 'opensilk-growth',
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(body ? { 'content-type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${method} ${path}: ${res.status} ${await res.text()}`);
  return raw ? res.text() : res.json();
}

// ---------- Sources: a repo seen as a file list + reader ----------
function walk(dir, base = dir, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules' || name === '.opensilk') continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, base, acc);
    else acc.push(relative(base, p).split(sep).join('/'));
  }
  return acc;
}

export function localSource(dir) {
  const files = walk(dir);
  return {
    kind: 'local',
    files,
    async read(path) { const p = join(dir, path); return existsSync(p) ? readFileSync(p, 'utf8') : null; },
    async metadata() { return null; },
  };
}

export async function remoteSource(owner, name) {
  const meta = await gh(`/repos/${owner}/${name}`);
  if (!meta) throw new Error(`Repository ${owner}/${name} not found`);
  const tree = await gh(`/repos/${owner}/${name}/git/trees/${meta.default_branch}?recursive=1`);
  const files = (tree?.tree ?? []).filter((t) => t.type === 'blob').map((t) => t.path);
  return {
    kind: 'remote',
    files,
    async read(path) { return files.includes(path) ? gh(`/repos/${owner}/${name}/contents/${encodeURI(path)}`, { raw: true }) : null; },
    async metadata() { return { description: meta.description, topics: meta.topics ?? [], homepage: meta.homepage, visibility: meta.visibility }; },
  };
}

// "skills/*/SKILL.md" → at least one match; "docs/" → a file under it; else exact path.
export function hasPath(files, pattern) {
  if (pattern.endsWith('/')) return files.some((f) => f.startsWith(pattern));
  if (pattern.includes('*')) {
    const re = new RegExp('^' + pattern.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]+') + '$');
    return files.some((f) => re.test(f));
  }
  return files.includes(pattern);
}

// ---------- Generated README blocks ----------
const GH = (owner, name) => `https://github.com/${owner}/${name}`;

export function renderBlock(kind, lang, repoName, { registry = loadRegistry(), messaging = loadMessaging() } = {}) {
  const owner = registry.owner;
  const vi = lang === 'vi';
  // [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — the single campaign block (hero + four ownership promises + this repo's hook).
  if (kind === 'campaign') return renderCampaign(vi, messaging, repoName, owner);
  if (kind === 'value') return renderValue(vi, messaging, findRepo(repoName, registry), owner);
  if (kind === 'ecosystem') {
    const order = { hub: 0, kit: 1, skill: 1, core: 2, business: 3 }; // business (pilot / app repos of the owner): last; [2026-12-12 10:15 PM Johnny Chu - Chu Hoàng Anh] AGENTLESS — skill: a standalone Agent Skill
    const repos = [...registry.repositories].sort((a, b) => order[a.role] - order[b.role] || (a.pin || 99) - (b.pin || 99));
    // [2026-12-14 12:10 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — every row says which Less the repo serves.
    const lessName = (r) => messaging.agentLess.less.find((x) => x.id === r.agentLess?.less)?.name ?? '—';
    const head = vi ? '| Repo | Vai trò | Giảm việc gì |\n| --- | --- | --- |' : '| Repo | Role | Reduces |\n| --- | --- | --- |';
    const rows = repos.map((r) => {
      const label = r.name === repoName ? `**${r.name}** (${vi ? 'repo này' : 'this repo'})` : `[${r.name}](${GH(owner, r.name)})`;
      return `| ${label} | ${r.short[vi ? 'vi' : 'en']} | ${lessName(r)} |`;
    });
    const title = vi ? '## Hệ sinh thái OpenSilk' : '## OpenSilk ecosystem';
    const tail = vi
      ? `_${messaging.vi.closing}_`
      : `_${messaging.closing}_`;
    return [title, '', head, ...rows, '', tail].join('\n');
  }
  if (kind === 'capabilities') return renderCapabilities(vi, messaging, owner);
  if (kind === 'pitch') return renderPitch(vi, messaging, owner);
  if (kind === 'scoreboard') return renderScoreboard(vi, messaging);
  if (kind === 'footer') return renderFooter(lang, { owner, messaging, repo: repoName });
  if (kind === 'contact') return renderContact(lang, messaging);
  if (kind === 'faq') return renderFaq(vi, messaging);
  throw new Error(`Unknown block ${kind}`);
}

// [2026-12-08 07:55 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — domain FAQ (docs/GEO.md §3): question as a heading, answer as one paragraph, so
// people, search engines and AI engines can quote one answer at a time. Text lives in brand/messaging.json › faq.
export function renderFaq(vi, messaging = loadMessaging()) {
  const t = messaging.faq[vi ? 'vi' : 'en'];
  return [`## ${t.title}`, '', ...t.items.flatMap(([q, a]) => [`### ${q}`, '', a, ''])].join('\n').replace(/\n+$/, '');
}

// [2026-12-08 07:55 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — which README files get blocks, in which language. A repo may declare
// registry › readme (open-ketoan: README.md = vi, README.en.md = en); otherwise README.md = en, README.vi.md = vi.
// footer / contact render both languages when the repo has only one README.
export function readmeTargets(repo, has) {
  const declared = repo?.readme ? Object.entries(repo.readme) : [['README.md', 'en'], ['README.vi.md', 'vi']];
  const present = declared.filter(([f]) => has(f));
  return present.map(([file, lang]) => ({ file, lang, single: present.length === 1 }));
}
// Profile blocks plus the repo's own extraBlocks (registry › extraBlocks, e.g. faq on open-silk and open-ketoan).
export function blocksFor(repo, registry = loadRegistry()) {
  // [2026-12-19 07:55 PM Johnny Chu - Chu Hoàng Anh] EXP — registry › omitBlocks: a repo may drop a profile block (owner decision per repo); the generator and the audit both read this list.
  const omit = new Set(repo.omitBlocks ?? []);
  return [...registry.profiles[repo.role].blocks, ...(repo.extraBlocks ?? [])].filter((k) => !omit.has(k));
}
export function blockLang(kind, target) {
  return (kind === 'footer' || kind === 'contact') && target.single ? 'both' : target.lang;
}

// [2026-12-05 03:30 PM Johnny Chu - Chu Hoàng Anh] SCOREBOARD-0.1 — vision + North Star targets + link to the live scoreboard. Built from brand/messaging.json and
// reports/scoreboard.json (generated by automation/scoreboard/run.mjs), so it only changes when the catalog or the messaging changes — not with every measurement.
// [2026-12-06 03:42 PM Johnny Chu - Chu Hoàng Anh] POSITIONING — vision changed to "Anyone can build…"; the heading now carries the agent-centric primary keyword "AI-built business applications".
// [2026-12-08 05:39 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-08: bỏ câu "chưa phải kết quả đo" khỏi khối sinh; chỉ giữ nhãn mục tiêu
export function renderScoreboard(vi, messaging = loadMessaging()) {
  const sb = readJson('reports/scoreboard.json');
  const m = vi ? messaging.vi : messaging;
  const op = { '<=': '≤', '>=': '≥', '==': '=' };
  const u = (x) => ({ percent: ' %', per_1000_runs: ' / 1000 runs', minutes: ' min', days: ' d' }[x] ?? '');
  const rows = sb.north_star.map((n) => `| ${n.id} · ${n.name} | ${op[n.comparison]} ${n.D90}${u(n.unit)} | ${op[n.comparison]} ${n.D365}${u(n.unit)} |`);
  const g = sb.summary; const tot = Object.values(g).reduce((a, x) => ({ pass: a.pass + x.pass, total: a.total + x.total }), { pass: 0, total: 0 });
  return vi
    ? ['## Tầm nhìn và bảng chỉ số cho ứng dụng doanh nghiệp do AI xây dựng', '', `**Tầm nhìn:** ${m.vision}`, '', `**Sứ mệnh:** ${m.mission}`, '', `**North Star:** ${m.northStar}`, '',
      '| Chỉ số North Star | Mục tiêu D90 | Mục tiêu D365 |', '| --- | ---: | ---: |', ...rows, '',
      `<sub>Mục tiêu D90 và D365. Trạng thái sống, bằng chứng và cả ${tot.total} chỉ số: [Bảng chỉ số áp dụng OpenSilk](${sb.report_url.replace(/scoreboard\.md$/, 'scoreboard.vi.md')}) · chiến lược: [Bizcity Agent-Centric](${sb.strategy_url}).</sub>`].join('\n')
    : ['## Vision and scoreboard for AI-built business applications', '', `**Vision:** ${m.vision}`, '', `**Mission:** ${m.mission}`, '', `**North Star:** ${m.northStar}`, '',
      '| North Star metric | D90 target | D365 target |', '| --- | ---: | ---: |', ...rows, '',
      `<sub>D90 and D365 targets. Live status, evidence and all ${tot.total} metrics: [OpenSilk Agent Adoption Scoreboard](${sb.report_url}) · strategy: [Bizcity Agent-Centric](${sb.strategy_url}).</sub>`].join('\n');
}

// [2026-12-07 11:34 AM Johnny Chu - Chu Hoàng Anh] TRUST-FIRST — "see the value in seconds": core point, the framework capabilities with their REAL status
// (brand/messaging.json › capabilities, checked against open-silk) and the two sides of Dual Trust. A capability is never shown as available without code + tests.
export const CAPABILITY_STATUS = {
  shipped: { en: '✅ Available', vi: '✅ Đã có' },
  partial: { en: '🟡 Partial', vi: '🟡 Một phần' },
  external: { en: '🔗 Separate repo', vi: '🔗 Repo riêng' },
};
export function renderCapabilities(vi, messaging = loadMessaging(), owner = loadRegistry().owner) {
  const l = vi ? 'vi' : 'en';
  const c = messaging.capabilities; const dt = messaging.dualTrust[l]; const core = (vi ? messaging.vi : messaging).corePoint;
  const src = (p) => `${GH(owner, c.repo)}/blob/main/${p}`;
  const rows = c.items.map((x) => {
    const st = CAPABILITY_STATUS[x.status];
    if (!st) throw new Error(`capability ${x.id}: unknown status ${x.status}`);
    return `| ${x.id} | ${x.problem[l]} | [${x.name}](${src(x.evidence)}) | ${st[l]}${x.note ? ` — ${x.note[l]}` : ''} |`;
  });
  const count = (s) => c.items.filter((x) => x.status === s).length;
  const tech = dt.technical; const biz = dt.business;
  const n = Math.max(tech.items.length, biz.items.length);
  const pair = Array.from({ length: n }, (_, i) => `| ${tech.items[i] ?? ''} | ${biz.items[i] ?? ''} |`);
  const ver = messaging.agentLess.verification[l];
  // [2026-12-14 12:10 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — supporting assurance first (Dual Trust, faster verification), then the capability list.
  return [
    `## ${dt.title}`,
    '',
    dt.lead,
    '',
    `| ${tech.name} · ${tech.source} | ${biz.name} · ${biz.source} |`,
    '| --- | --- |',
    ...pair,
    '',
    `<sub>${dt.status} [Trust Scoreboard](${messaging.dualTrust.scoreboard}).</sub>`,
    '',
    `### ${ver.title}`,
    '',
    `${ver.line} [${ver.link}](${GH(owner, c.repo)}/blob/main/docs/guides/ADAPTIVE-TEST-RUNNER.md).`,
    '',
    vi ? '## Nền móng có sẵn: AI không cần xây lại' : '## The foundation is already built: AI does not rebuild it',
    '',
    ...core.lines.map((x) => `- ${x}`),
    '',
    vi ? '| # | Việc AI thường phải xây lại | Năng lực OpenSilk | Trạng thái |' : '| # | What AI usually rebuilds | OpenSilk capability | Status |',
    '| ---: | --- | --- | --- |',
    ...rows,
    '',
    vi
      ? `<sub>${count('shipped')} đã có mã + test · ${count('partial')} một phần · ${count('external')} ở repo riêng. Kiểm trên open-silk \`${c.checkedCommit}\` ngày ${c.checkedAt}; bấm tên năng lực để xem mã.</sub>`
      : `<sub>${count('shipped')} available with code + tests · ${count('partial')} partial · ${count('external')} in a separate repo. Checked on open-silk \`${c.checkedCommit}\`, ${c.checkedAt}; click a capability to see the code.</sub>`,
  ].join('\n');
}

// [2026-12-14 12:10 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — the short notice every ecosystem README carries: tagline, the three Less in order,
// what THIS repo contributes, where to try it and where to check it. The 90% qualifier stays in the footer / numbers section (README-STANDARD).
export function renderValue(vi, messaging = loadMessaging(), repo = null, owner = loadRegistry().owner) {
  const a = messaging.agentLess; const l = vi ? 'vi' : 'en'; const m = vi ? messaging.vi : messaging;
  // [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — every ecosystem README states the accounting-connected position and the red thread.
  const mp = messaging.marketPosition[l];
  const own = repo?.agentLess;
  const links = [
    `[${vi ? 'Thử AgentLess Skill' : 'Try AgentLess Skill'}](${a.links.agentless})`,
    `[OpenSilk](${a.links.framework})`,
    `[${messaging.openLibrary.name}](${a.links.library})`, // [2026-12-22 01:39 PM Johnny Chu - Chu Hoàng Anh] OPEN-BA — label from messaging (Open BA), URL unchanged
    `[${vi ? 'Xem benchmark' : 'See the benchmarks'}](${a.links.benchmarks})`,
  ];
  return [
// [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — experience line first, then Agent Less with the Three Less question (agentLess.question).
    `> **${m.oneLiner}**`,
    '>',
    `> **${a.tagline}** ${a.question[l]}`,
    '>',
    ...a.less.map((x) => `> - **${x.name}:** ${x[l].line}`),
    ...(own ? ['>', `> **${vi ? 'Repo này' : 'This repo'} — ${a.less.find((x) => x.id === own.less).name}:** ${own[l]}.`] : []),
    '>',
    `> ${links.join(' · ')}`,
    '>',
    // [2026-12-15 06:30 PM Johnny Chu - Chu Hoàng Anh] ON-POS — owner 2026-12-15: the category line is the key point, so it leads the shared block in bold.
    `> **OpenSilk — ${m.category}.** ${messaging.openNeuralese[l].short} ${messaging.redThread[l].short}`,
  ].join('\n');
}

// [2026-12-15 05:36 PM Johnny Chu - Chu Hoàng Anh] ON-POS — Open Neuralese section of the open-silk hero. Status comes from brand/messaging.json › openNeuralese (re-checked against bizcity-platform).
export function renderNeuralese(vi, messaging = loadMessaging(), t = messaging.pitch[vi ? 'vi' : 'en']) {
  const n = messaging.openNeuralese; const l = vi ? 'vi' : 'en';
  if (!n) return [];
  const row = (cells) => `| ${cells.join(' | ')} |`;
  return [
    `### ${t.neuraleseTitle}`,
    '',
    `**${n[l].definition}** ${n[l].whyItMatters}`,
    '',
    n[l].today,
    '',
    row(t.neuraleseHead), `|${' --- |'.repeat(t.neuraleseHead.length)}`,
    ...n.assetTypes.map((x) => row([x.name, t.neuraleseStatus[x.status] ?? x.status, x[l]])),
    '',
    `**${t.neuraleseRelTitle}**`,
    '',
    row(t.neuraleseRelHead), `|${' --- |'.repeat(t.neuraleseRelHead.length)}`,
    ...n.relationships[l].map(([name, role]) => row([`**${name}**`, role])),
    '',
    `<sub>${n[l].notThis} ${n[l].claims} [${t.neuraleseLink}](${n.links.standard}).</sub>`,
    '',
  ];
}

// The open-silk hero: Agent Less → three Less → Business Silks → quick start → proof → business applications (owner order 2026-12-13).
// Silk numbers are read from registry/silk-inventory.json; nothing is typed here.
export function renderPitch(vi, messaging = loadMessaging(), owner = loadRegistry().owner, silks = loadSilks()) {
  const a = messaging.agentLess; const l = vi ? 'vi' : 'en'; const m = vi ? messaging.vi : messaging;
  const t = messaging.pitch[l]; const sk = a.silks[l]; const q = a.quickstart;
  const row = (cells) => `| ${cells.join(' | ')} |`;
  const rule = (n) => `|${' --- |'.repeat(n)}`;
  const counts = vi
    ? [['Silk Thread trong repo nghiệp vụ', silks.total], [`Đã có thẻ ở ${messaging.openLibrary.name}`, silks.inLibrary], ['Lĩnh vực', `${silks.domains.length} (${silks.domains.join(', ')})`], ['Repo nguồn khai đã kiểm (reported)', silks.reportedBySource], ['Kiểm chứng độc lập', silks.independentlyVerified], ['Lượt dùng lại đã khai', silks.declaredReuse]]
    : [['Silk Threads in business repos', silks.total], [`Cards in ${messaging.openLibrary.name}`, silks.inLibrary], ['Domains', `${silks.domains.length} (${silks.domains.join(', ')})`], ['Verification reported by the source repo', silks.reportedBySource], ['Independently verified', silks.independentlyVerified], ['Declared reuses', silks.declaredReuse]];
  return [
    `## ${a.tagline}`,
    '',
    // [2026-12-19 05:52 PM Johnny Chu - Chu Hoàng Anh] EXP — the pitch sits under the experience hero, so it carries the Three Less question, not the one-liner again.
    `**${a.question[l]}**`,
    '',
    // [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — the hero says what the foundation is for before the three Less.
    `${messaging.marketPosition[l].description} **${messaging.redThread[l].short}**`,
    '',
    `### ${t.lessTitle}`,
    '',
    row(t.lessHead), rule(t.lessHead.length),
    ...a.less.map((x) => row([`**${x.name}**`, x[l].detail, `[${x.layer}](${x.id === 'rewriting' ? a.links.library : x.id === 'rediscovery' ? a.links.silkStandard : a.links.framework})`])),
    '',
    // [2026-12-15 05:36 PM Johnny Chu - Chu Hoàng Anh] ON-POS — the hero names Open Neuralese right after the three Less: definition, what exists today, the seven asset types with honest status, and what it is not.
    ...renderNeuralese(vi, messaging, t),
    `## ${sk.title}`,
    '',
    `${sk.lead} ${sk.target}`,
    '',
    row(vi ? ['Hôm nay', 'Số lượng'] : ['Today', 'Count']), rule(2),
    ...counts.map(row),
    '',
    `<sub>${vi ? 'Đếm từ nguồn ngày' : 'Counted from source on'} ${silks.measuredAt} · [${vi ? 'đọc các Silk' : 'read the Silks'}](${a.links.silks}) · [${vi ? 'chuẩn Silk Thread' : 'Silk Thread standard'}](${a.links.silkStandard}). ${sk.own}</sub>`,
    '',
    `\`${sk.loop}\``,
    '',
    `## ${t.startTitle}`,
    '',
    q[l].intro,
    '',
    '```text',
    `Read ${q.skillUrl}`,
    q[l].follow,
    '```',
    '',
    `${vi ? 'Ví dụ việc:' : 'Example task:'} *${q[l].example}*`,
    '',
    `### ${t.startFrom}`,
    '',
    row(t.routeHead), rule(t.routeHead.length),
    ...a.routes.map((r) => row([r[l][0], `[${r[l][1]}](${GH(owner, r.repo)})`, r[l][2]])),
    '',
    `## ${t.proofTitle}`,
    '',
    `${t.proof} [${t.proofLink}](${a.links.benchmarks}).`,
    '',
    `## ${t.appsTitle}`,
    '',
    row(t.appsHead), rule(t.appsHead.length),
    ...a.apps.map((x) => row([x[l][0], `[${x.repo}](${GH(owner, x.repo)})`, x[l][1]])),
    '',
    `<sub>${messaging.marketPosition[l].supportingTarget}</sub>`,
  ].join('\n');
}

// [2026-12-07 08:35 PM Johnny Chu - Chu Hoàng Anh] OWNER-CONTACT — owner contact, the very last thing of every README of the owner (public and private). lang 'both' = README.md with no README.vi.md.
export function renderContact(lang, messaging = loadMessaging()) {
  const c = messaging.contact;
  const label = lang === 'both' ? `${c.en.label} · ${c.vi.label}` : c[lang === 'vi' ? 'vi' : 'en'].label;
  const site = (u) => u.replace(/^https:\/\//, '').replace(/\/$/, '');
  return [`**${label}:** ${c.name}`, '', `📞 ${c.phone} · ✉️ [${c.email}](mailto:${c.email}) · ${c.links.map((u) => `[${site(u)}](${u})`).join(' · ')}`].join('\n');
}

// Footer for every README of the owner's repositories. lang 'both' (a README.md with no README.vi.md
// beside it) renders English then Vietnamese.
// [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — KILL SAAS NOW (owner 2026-12-15). One source: brand/messaging.json › campaign. The banner is the owner's image
// (red #b50916, white bold); the text below repeats it so people and agents can read and search it.
export function campaignDest(messaging = loadMessaging()) {
  const k = messaging.campaign;
  return k.published ? k.repo : k.fallbackRepo;
}
export function renderCampaignPromises(vi, messaging = loadMessaging(), owner = loadRegistry().owner) {
  const k = messaging.campaign; const l = vi ? 'vi' : 'en';
  return k.promises.map((x) => `- **${x[l]}** — ${x.repos.map(([n, r]) => `[${n}](${GH(owner, r)})`).join(' & ')}.`);
}
// [2026-12-19 05:41 PM Johnny Chu - Chu Hoàng Anh] EXP — the foundation repos (messaging.silkExperience.repos) carry the experience-first hero instead:
// Silks → real cases from the ERP repo → Three Less. Every other repo keeps KILL SAAS NOW.
export const isExperienceRepo = (repoName, messaging = loadMessaging()) => Boolean(messaging.silkExperience?.repos.includes(repoName));
export function renderExperience(vi, messaging = loadMessaging(), owner = loadRegistry().owner, repoName = '') {
  const x = messaging.silkExperience; const l = vi ? 'vi' : 'en'; const t = x[l];
  const link = (e) => `- [${e[l][0]}](${GH(owner, e.repo)}/blob/main/${x.library.path}/${e.id}.silk.md) — ${e[l][1]}`;
  const group = (kind, [name, what]) => [`**${name} — ${what}**`, '', ...x.examples.filter((e) => e.kind === kind).map(link)];
  const less = messaging.agentLess.less;
  return [
    // [2026-12-19 07:11 PM Johnny Chu - Chu Hoàng Anh] EXP — heroInTitle: the hero is the README H1 there, so the block starts with the lead.
    ...(x.heroInTitle?.includes(repoName) ? [] : [`## ${t.hero}`, '']),
    `**${t.lead}**`,
    '',
    t.real,
    '',
    `${t.explore[0]} [${t.explore[1]}](${GH(owner, x.library.repo)}/tree/main/${x.library.path}):`,
    '',
    ...group('business', t.business),
    '',
    ...group('trust', t.trust),
    '',
    `**${t.closing}**`,
    '',
    `### ${t.lessTitle}`,
    '',
    ...less.map((y, i) => `- **${y.name}** — ${t.less[i]}`),
    '',
    `**${messaging.tagline}**`,
  ].join('\n');
}
export function renderCampaign(vi, messaging = loadMessaging(), repoName = '', owner = loadRegistry().owner) {
  if (isExperienceRepo(repoName, messaging)) return renderExperience(vi, messaging, owner, repoName);
  const k = messaging.campaign; const l = vi ? 'vi' : 'en'; const t = k[l];
  const banner = `https://raw.githubusercontent.com/${owner}/opensilk-growth/main/${k.banner[l]}`;
  const hook = k.hooks[repoName];
  const dest = GH(owner, campaignDest(messaging));
  return [
    `<p align="center"><a href="${dest}"><img src="${banner}" alt="${t.hero.join(' ')}" width="720"></a></p>`,
    '',
    // [2026-12-15 07:46 PM Johnny Chu - Chu Hoàng Anh] KSN — hero only, no tagline (owner second image).
    `**${t.hero.join(' ')}**`,
    '',
    `**${t.promise}**`,
    '',
    ...renderCampaignPromises(vi, messaging, owner),
    ...(hook && repoName !== k.repo ? ['', `**${t.thisRepo}: ${hook[l]}**`] : []),
    '',
    `<sub>${t.keep}</sub>`,
  ].join('\n');
}

export function renderFooter(lang, { owner = loadRegistry().owner, messaging = loadMessaging(), repo = '' } = {}) {
  const f = messaging.footer;
  // [2026-12-07 08:18 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — step 3 "readme" surface: one quiet support line per README, pointing to THIS repo
  // (canonical upstream); wording from messaging.json › support; no count, no benefit, no penalty.
  const support = (l) => {
    if (!repo) return [];
    const s = messaging.support[l];
    // [2026-12-07 08:19 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — owner: the star always goes to open-silk; the issue link stays on this repo.
    const star = GH(owner, messaging.support.starRepo);
    return [`⭐ [${s.starOpenSilk}](${star}) · [${s.issue}](${GH(owner, repo)}/issues) — ${s.short.split(' — ')[0]}.`, ''];
  };
  // [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — footer = the KILL SAAS NOW call to action (owner 2026-12-15), built from messaging.campaign; replaces the Clone Everything footer.
  const one = (l) => {
    const k = messaging.campaign; const t = k[l];
    // [2026-12-19 05:41 PM Johnny Chu - Chu Hoàng Anh] EXP — foundation repos: experience closing first; KILL SAAS NOW kept as one optional campaign link.
    if (isExperienceRepo(repo, messaging)) {
      const x = messaging.silkExperience[l];
      return [
        `**${x.closing}**`,
        '',
        `${x.campaignLink}: [${t.hero.join(' ')}](${GH(owner, campaignDest(messaging))}) · ${t.toolsLabel}: ${k.tools.map(([n, r]) => `[${n}](${GH(owner, r)})`).join(' · ')}.`,
        '',
        `**[${f[l].powered.replace(/\.$/, '')}](${GH(owner, f.poweredBy)}).**`,
        '',
        ...support(l).filter((y, i, a) => !(i === a.length - 1 && y === '')),
      ].join('\n');
    }
    return [
      // [2026-12-15 07:57 PM Johnny Chu - Chu Hoàng Anh] KSN — the first hero line may end with "," (Vietnamese sentence).
      `## [${t.hero[0].replace(/[.,]$/, '')}](${GH(owner, campaignDest(messaging))})`,
      '',
      `**${t.hero.slice(1).join(' ')}**`,
      '',
      `${t.promise}`,
      '',
      ...renderCampaignPromises(l === 'vi', messaging, owner),
      '',
      t.support[1],
      '',
      `${t.toolsLabel}: ${k.tools.map(([n, r]) => `[${n}](${GH(owner, r)})`).join(' · ')}.`,
      '',
      `**[${f[l].powered.replace(/\.$/, '')}](${GH(owner, f.poweredBy)}).**`,
      '',
      ...support(l).filter((x, i, a) => !(i === a.length - 1 && x === '')),
    ].join('\n');
  };
  const parts = lang === 'both' ? [one('en'), one('vi')] : [one(lang === 'vi' ? 'vi' : 'en')];
  return ['---', '', parts.join('\n\n')].join('\n');
}

const marker = (kind, edge) => `<!-- opensilk:${kind}:${edge} -->`;

export function readBlock(text, kind) {
  const s = text.indexOf(marker(kind, 'start'));
  const e = text.indexOf(marker(kind, 'end'));
  if (s < 0 || e < s) return null;
  return text.slice(s + marker(kind, 'start').length, e).replace(/^\r?\n|\r?\n$/g, '');
}

// Returns the text with the block replaced (or inserted at a sensible place).
export function applyBlock(text, kind, body) {
  const wrapped = `${marker(kind, 'start')}\n${body}\n${marker(kind, 'end')}`;
  const s = text.indexOf(marker(kind, 'start'));
  const e = text.indexOf(marker(kind, 'end'));
  if (s >= 0 && e > s) return text.slice(0, s) + wrapped + text.slice(e + marker(kind, 'end').length);
  const lines = text.split('\n');
  // [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — campaign: the very top, after the language switch (or the H1), above the value block.
  if (kind === 'campaign') {
    const v = lines.findIndex((l) => l.includes(marker('value', 'start')));
    if (v >= 0) { lines.splice(v, 0, wrapped, ''); return lines.join('\n'); }
    let at = lines.findIndex((l) => /README(\.vi|\.en)?\.md\)/.test(l) && /English|Tiếng Việt/.test(l));
    if (at < 0) at = lines.findIndex((l) => /^# /.test(l));
    lines.splice(at + 1, 0, '', wrapped);
    return lines.join('\n');
  }
  if (kind === 'value') {
    // after the language switch line if present, else after the H1
    let at = lines.findIndex((l) => /README(\.vi)?\.md\)/.test(l) && /English|Tiếng Việt/.test(l));
    if (at < 0) at = lines.findIndex((l) => /^# /.test(l));
    lines.splice(at + 1, 0, '', wrapped);
    return lines.join('\n');
  }
  // [2026-12-07 08:35 PM Johnny Chu - Chu Hoàng Anh] OWNER-CONTACT — contact: the very last thing; footer: last, but above contact when contact exists.
  if (kind === 'contact') return text.replace(/\s*$/, '\n\n') + wrapped + '\n';
  if (kind === 'footer') {
    const ci = text.indexOf(marker('contact', 'start'));
    if (ci >= 0) return text.slice(0, ci).replace(/\s*$/, '\n\n') + wrapped + '\n\n' + text.slice(ci);
    return text.replace(/\s*$/, '\n\n') + wrapped + '\n';
  }
  // [2026-12-08 07:55 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — faq: before the scoreboard block, else before License, else above the footer / contact.
  if (kind === 'faq') {
    let at = lines.findIndex((l) => l.includes(marker('scoreboard', 'start')));
    if (at < 0) at = lines.findIndex((l) => /^## (License|Giấy phép)/.test(l));
    if (at < 0) at = lines.findIndex((l) => l.includes(marker('footer', 'start')) || l.includes(marker('contact', 'start')));
    if (at < 0) return text.replace(/\s*$/, '\n\n') + wrapped + '\n';
    lines.splice(at, 0, wrapped, '');
    return lines.join('\n');
  }
  // scoreboard: right before the ecosystem block when present (SCOREBOARD-0.1)
  if (kind === 'scoreboard') {
    const eco = lines.findIndex((l) => l.includes(marker('ecosystem', 'start')));
    if (eco >= 0) { lines.splice(eco, 0, wrapped, ''); return lines.join('\n'); }
  }
  // ecosystem: before the License section, else at the end
  const at = lines.findIndex((l) => /^## (License|Giấy phép)/.test(l));
  if (at < 0) return text.replace(/\s*$/, '\n\n') + wrapped + '\n';
  lines.splice(at, 0, wrapped, '');
  return lines.join('\n');
}

export function langOf(path) { return /\.vi\.md$/.test(path) ? 'vi' : 'en'; }
