// The OpenSilk repo standard as code. Each check returns findings:
// { level: 'error' | 'warn', id, file?, message, fix? }
import { findRepo, loadRegistry, loadMessaging, loadKeywords, loadSkills, hasPath, renderBlock, readBlock, topicsFor, readmeTargets, blockLang, blocksFor, templateFor, missingTranslations } from './core.mjs';
import { checkDrift, markerOf } from './i18n-drift.mjs';
import { checkGeo, GEO_FILE } from './geo.mjs';
import { checkRetailClaims, loadCases } from './retail-claims.mjs';

// [2026-12-27 11:16 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — repo renamed open-silk → open-backend; pages that still link the old name redirect and stay accepted.
export const BUSINESS_SPEC_HOME = 'hoanganh8389/open-backend/main/skills/business-specification/';
export const BUSINESS_SPEC_HOMES = [BUSINESS_SPEC_HOME, 'hoanganh8389/open-silk/main/skills/business-specification/'];
const lower = (s) => (s ?? '').toLowerCase();

export function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text ?? '');
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
  }
  return out;
}

export function checkSkill(path, text) {
  const f = [];
  const dir = path.split('/').at(-2);
  const fm = parseFrontmatter(text);
  if (!fm) return [{ level: 'error', id: 'skill-frontmatter', file: path, message: 'SKILL.md has no YAML frontmatter (--- name / description ---).' }];
  if (!fm.name) f.push({ level: 'error', id: 'skill-name', file: path, message: 'frontmatter `name` is missing.' });
  else if (fm.name !== dir) f.push({ level: 'error', id: 'skill-name', file: path, message: `frontmatter name "${fm.name}" must equal its folder "${dir}".` });
  else if (!/^[a-z0-9-]{1,64}$/.test(fm.name)) f.push({ level: 'error', id: 'skill-name', file: path, message: 'name must be lowercase letters, digits and hyphens, at most 64 chars.' });
  const d = fm.description ?? '';
  if (d.length < 40) f.push({ level: 'error', id: 'skill-description', file: path, message: 'description is missing or shorter than 40 chars; agents pick skills by it.' });
  if (d.length > 1024) f.push({ level: 'error', id: 'skill-description', file: path, message: 'description is longer than 1024 chars.' });
  // [2026-12-08 06:08 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — repo bản địa (open-ketoan…) viết skill tiếng Việt: nhận cả "Dùng khi / Dùng trước / Dùng sau"
  if (d && !/\buse (it )?when\b/i.test(d) && !/(?<!\p{L})dùng (khi|trước|sau)(?!\p{L})/iu.test(d)) f.push({ level: 'warn', id: 'skill-trigger', file: path, message: 'description should say "Use when …" so agents know when to load it.' });
  if (d.length > 600) f.push({ level: 'warn', id: 'skill-description-long', file: path, message: `description is ${d.length} chars; skill lists truncate long ones, aim for ≤ 600.` });
  if (d && !/opensilk|open-silk|open-backend|open backend|open-ketoan|open-cake|open-kiot|bizcity/i.test(d + (fm.name ?? ''))) f.push({ level: 'warn', id: 'skill-brand', file: path, message: 'description or name should name OpenSilk (or open-silk / open-ketoan / open-cake) so the skill is found by brand searches.' });
  return f;
}

// Extra rules for skills that build business apps (audience "builder").
export function checkBuilderSkill(path, text) {
  const f = [];
  const body = text.replace(/^---[\s\S]*?---/, '');
  if (!/approval|ask (the user )?before|wait for/i.test(body)) f.push({ level: 'error', id: 'skill-approval', file: path, message: 'builder skill must tell the agent to ask for approval before writes, installs or migrations.' });
  if (!/invent|fabricat|make up/i.test(body)) f.push({ level: 'error', id: 'skill-no-invent', file: path, message: 'builder skill must forbid inventing packages, APIs or commands.' });
  if (body.split('\n').length > 300) f.push({ level: 'warn', id: 'skill-size', file: path, message: 'SKILL.md is over 300 lines; move detail to reference files so loading it costs fewer tokens.' });
  return f;
}

// [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — a line that lists phrases NOT to say (style guides, claims policies) quotes them; it does not claim them.
const PROHIBITION = /không (được )?(nói|dùng|viết)|never (say|use|write|conflate)|do not (say|use|write)|don't (say|use|write)|forbidden|do not claim|never claim|không tuyên bố|(^|\s)cấm(\s|:|$)/i;

export function checkClaims(path, text, messaging = loadMessaging()) {
  const f = [];
  const t = lower((text ?? '').split('\n').filter((l) => !PROHIBITION.test(l)).join('\n'));
  for (const bad of messaging.claimsPolicy.forbidden) {
    if (t.includes(lower(bad))) f.push({ level: 'error', id: 'claims-forbidden', file: path, message: `forbidden claim "${bad}". ${messaging.claimsPolicy.rule}` });
  }
  // [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — owner 2026-12-15: the exact campaign slogans (claimsPolicy.approvedSlogans) need no target footnote; any other 90% still does.
  const t90 = (messaging.claimsPolicy.approvedSlogans?.lines ?? []).reduce((acc, s) => acc.split(lower(s)).join(' '), t);
  if (/\b90\s?%/.test(t90) && !messaging.claimsPolicy.qualifiers.some((q) => lower(text).includes(lower(q)))) {
    f.push({ level: 'error', id: 'claims-qualifier', file: path, message: 'mentions 90% without saying it is a target/goal (mục tiêu).', fix: messaging.qualifier });
  }
  // [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — a README still leading with a superseded headline is reported (warn: dated history may quote it).
  // History is not a lead: the changelog, HTML comments and lines that say what was replaced may quote an old headline.
  if (!/(^|\/)CHANGELOG\.md$/i.test(path)) {
    const live = lower((text ?? '').replace(/<!--[\s\S]*?-->/g, '').split('\n').filter((l) => !/supersede|replaces|replaced|\(thay /i.test(l)).join('\n'));
    for (const old of messaging.claimsPolicy.superseded?.phrases ?? []) {
      if (live.includes(lower(old))) f.push({ level: 'warn', id: 'positioning-superseded', file: path, message: `superseded headline "${old}" (brand/messaging.json › marketPosition).` });
    }
  }
  // [2026-12-14 12:12 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — "thousands of Silks" is a target: the same line must say so.
  const silk = messaging.claimsPolicy.silkCount;
  if (silk) for (const line of (text ?? '').split('\n')) {
    if (!/(thousands of|hàng nghìn)[^.\n]*silk/i.test(line) || PROHIBITION.test(line)) continue;
    if (!silk.qualifiers.some((q) => lower(line).includes(lower(q)))) f.push({ level: 'error', id: 'claims-silk-count', file: path, message: `Silk count stated as fact. ${silk.rule}` });
  }
  // [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — retail claim types, line by line.
  f.push(...checkRetailClaims(path, text, { retail: messaging.retailLeadership, cases: loadCases().cases, prohibition: PROHIBITION }));
  return f;
}

// [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — repos outside the registry (forks, business repos made from a skill or a kit,
// private deployments) are audited as profile "business" when they carry docs/geo.json; `owner` other than the registry owner = fork.
export async function auditRepo({ name, source, owner, registry = loadRegistry(), messaging = loadMessaging(), keywords = loadKeywords() }) {
  const fork = Boolean(owner) && owner.toLowerCase() !== registry.owner.toLowerCase();
  // [2026-12-27 10:29 PM Johnny Chu - Chu Hoàng Anh] OBM-G6 — an alias (open-backend) finds the canonical entry (open-silk)
  const registered = !fork ? findRepo(name, registry) : null;
  if (registered) name = registered.name;
  if (!registered && !source.files.includes(GEO_FILE)) return { name, findings: [{ level: 'error', id: 'registry', message: `${name} is neither in registry/repositories.json nor carries ${GEO_FILE}.`, fix: 'node <opensilk-growth>/automation/geo-init/run.mjs --dir . --write' }] };
  const repo = registered ?? { name, role: 'business', community: true };
  // A private business repo (visibility private) carries no public footer: nothing about it is published.
  const isPrivate = repo.community && /"visibility"s*:s*"private"/.test((await source.read(GEO_FILE)) ?? '');
  const profile = registry.profiles[repo.role];
  const files = source.files;
  const findings = [];
  const push = (...xs) => findings.push(...xs);

  // [2026-12-06 11:01 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — a Vietnamese-first repo (open-ketoan) pairs README.md with README.en.md; that satisfies the second language.
  const langPair = (p) => p === 'README.vi.md' && files.includes('README.en.md');
  // [2026-12-10] AWESOME-KE-TOAN — the same pairing satisfies a *required* README.vi.md (hub profile) when the registry declares README.md as Vietnamese.
  const viFirst = (p) => langPair(p) && repo.readme?.['README.md'] === 'vi';
  for (const p of profile.required) if (!hasPath(files, p) && !viFirst(p)) push({ level: 'error', id: 'file-required', file: p, message: `missing ${p} (profile "${repo.role}").` });
  for (const p of profile.recommended) if (!hasPath(files, p) && !langPair(p)) push({ level: 'warn', id: 'file-recommended', file: p, message: `missing ${p} (recommended).` });

  const readmes = ['README.md', 'README.vi.md'].filter((p) => files.includes(p));
  const texts = {};
  for (const p of readmes) texts[p] = await source.read(p);

  const en = texts['README.md'];
  if (en != null) {
    if (!/^# .+/m.test(en)) push({ level: 'error', id: 'readme-h1', file: 'README.md', message: 'README.md has no H1 title.' });
    if (texts['README.vi.md'] != null) {
      if (!en.includes('README.vi.md')) push({ level: 'warn', id: 'lang-switch', file: 'README.md', message: 'README.md does not link README.vi.md.' });
      if (!texts['README.vi.md'].includes('README.md')) push({ level: 'warn', id: 'lang-switch', file: 'README.vi.md', message: 'README.vi.md does not link README.md.' });
    }
    if (repo.role === 'kit' && !/```text/.test(en) && !/try this prompt/i.test(en)) push({ level: 'warn', id: 'agent-prompt', file: 'README.md', message: 'no copy-paste prompt for coding agents ("Try this prompt" + ```text block).' });
  }

  // [2026-12-08 07:55 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — same README files and languages as readme-blocks (registry › readme when declared).
  for (const target of readmeTargets(repo, (f) => files.includes(f))) {
    const p = target.file;
    if (texts[p] == null) texts[p] = await source.read(p);
    // [2026-12-31 11:56 PM Johnny Chu - Chu Hoàng Anh] README-OWNER-FIRST — a template without the bottom contact block keeps phone and email above the first section.
    if (templateFor(repo, registry)?.omitBlocks.includes('contact')) {
      const header = (texts[p] ?? '').replace(/<!--[\s\S]*?-->/g, '').split(/^## /m)[0];
      const { phone, email } = messaging.contact;
      if (!header.includes(phone) || !header.includes(email)) push({ level: 'error', id: 'header-contact', file: p, message: `phone ${phone} and email ${email} must appear above the first "##" section (template "${repo.readmeTemplate}").` });
    }
    // [2026-12-07 08:35 PM Johnny Chu - Chu Hoàng Anh] OWNER-CONTACT — the owner contact is required in every README of the OWNER (registered repos, private ones included); a business repo made by someone else from a kit never carries it.
    for (const kind of isPrivate ? (registered ? ['contact'] : []) : blocksFor(repo, registry)) {
      const have = readBlock(texts[p], kind);
      const want = renderBlock(kind, blockLang(kind, target), name, { registry, messaging });
      if (have == null) push({ level: 'error', id: `block-${kind}`, file: p, message: `missing generated "${kind}" block.`, fix: `node automation/readme-blocks/run.mjs --repo ${name} --dir <repo> --write` });
      else if (have.replace(/\r\n/g, '\n') !== want) push({ level: 'error', id: `block-${kind}`, file: p, message: `"${kind}" block is out of date with brand/messaging.json or the registry.`, fix: `node automation/readme-blocks/run.mjs --repo ${name} --dir <repo> --write` });
    }
  }

  // [2026-12-27 06:43 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-5 — translation drift across README editions (en / vi / zh-CN): runs when the repo
  //   has a zh-CN edition or an edition carries the i18n marker; zh-CN text missing from brand/messaging.json for this repo's blocks is a warning.
  {
    const targets = readmeTargets(repo, (f) => files.includes(f));
    const editions = [];
    for (const t of targets) { if (texts[t.file] == null) texts[t.file] = await source.read(t.file); if (texts[t.file] != null) editions.push({ file: t.file, lang: t.lang, text: texts[t.file] }); }
    if (editions.some((e) => e.lang === 'zh-CN' || markerOf(e.text))) {
      for (const f of checkDrift(editions)) push(f);
      if (editions.some((e) => e.lang === 'zh-CN')) {
        const keys = ['silkExperience', 'agentLess', 'pitch', 'openNeuralese', 'marketPosition', 'redThread', 'faq', 'dualTrust', 'capabilities', 'footer', 'support', 'contact'];
        const gaps = missingTranslations(messaging, keys);
        if (gaps.length) push({ level: 'warn', id: 'i18n-messaging', file: 'brand/messaging.json', message: `${gaps.length} text(s) have no zh-CN yet and render in English: ${gaps.slice(0, 4).join(', ')}${gaps.length > 4 ? ' …' : ''}.` });
      }
    }
  }

  // [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE — any repo link must be enough to get a business specification: the repo has an entry page, the README shows it, and the page points at the one template in open-silk (registry › businessSpec)
  if (repo.businessSpec) {
    const page = files.includes(repo.businessSpec) ? await source.read(repo.businessSpec) : null;
    if (page == null) push({ level: 'error', id: 'business-spec', file: repo.businessSpec, message: 'missing entry page for business specifications.' });
    else if (!BUSINESS_SPEC_HOMES.some((h) => page.includes(h))) push({ level: 'error', id: 'business-spec', file: repo.businessSpec, message: `entry page does not link the template in open-silk (${BUSINESS_SPEC_HOME}).` });
    // Web-only assistants get long pages paraphrased: the titles and the handoff keys must sit on the entry page itself.
    else if (!(/20\. (Bàn giao Silk và nguồn|Silk handoff and sources)/.test(page) && page.includes('confirmed, open_decisions, blocking'))) push({ level: 'error', id: 'business-spec', file: repo.businessSpec, message: 'entry page does not carry the 20 section titles and the silk_handoff keys to copy.' });
    for (const { file } of readmeTargets(repo, (f) => files.includes(f))) {
      if (!(texts[file] ?? '').includes(repo.businessSpec.split('/')[0])) push({ level: 'error', id: 'business-spec', file, message: `README does not link ${repo.businessSpec}.` });
    }
  }

  // Core repos carry large internal doc trees: check only their root files.
  const mdFiles = files.filter((p) => /\.md$/i.test(p) && (!p.includes('/') || /^skills\/[^/]+\/SKILL\.md$/.test(p) || (repo.role !== 'core' && /^docs\//.test(p))));
  for (const p of mdFiles) push(...checkClaims(p, texts[p] ?? (await source.read(p)), messaging));
  for (const p of files.filter((x) => /^skills\/[^/]+\/SKILL\.md$/.test(x))) push(...checkSkill(p, await source.read(p)));

  // GEO publishing contract (docs/GEO.md): enforced for repos outside the registry and for registry repos marked geo: "enforce".
  push(...await checkGeo(source, { registered: Boolean(registered), enforce: repo.community || repo.geo === 'enforce', fork }));

  const meta = repo.community ? null : await source.metadata();
  // [2026-12-08 08:01 PM Johnny Chu - Chu Hoàng Anh] GEO-2 — English keywords are looked up in the English README (README.en.md on a Vietnamese-first repo).
  const enFile = readmeTargets(repo, (f) => files.includes(f)).find((t) => t.lang === 'en')?.file ?? 'README.md';
  const haystack = lower([texts[enFile] ?? en, meta?.description ?? repo.description].join('\n'));
  for (const c of keywords.clusters.filter((k) => !repo.community && k.targets.includes(name))) {
    if (!haystack.includes(lower(c.primary))) push({ level: 'warn', id: 'keyword', message: `primary keyword "${c.primary}" (${c.id}) is not in ${enFile} or the description.` });
  }
  // [2026-12-27 06:45 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-7 — Chinese clusters are looked up in the zh-CN edition, only when the repo has one.
  const zhFile = readmeTargets(repo, (f) => files.includes(f)).find((t) => t.lang === 'zh-CN')?.file;
  if (zhFile && texts[zhFile] != null) {
    const zhText = lower(texts[zhFile]);
    for (const c of keywords.clusters.filter((k) => !repo.community && k.targets.includes(name) && k['zh-CN'])) {
      if (!zhText.includes(lower(c['zh-CN'].primary))) push({ level: 'warn', id: 'keyword-zh', file: zhFile, message: `Chinese keyword "${c['zh-CN'].primary}" (${c.id}) is not in ${zhFile}.` });
    }
  }

  if (meta) {
    if (!meta.description) push({ level: 'error', id: 'meta-description', message: 'GitHub description is empty.' });
    else if (meta.description.length > 350) push({ level: 'error', id: 'meta-description', message: 'GitHub description is longer than 350 chars.' });
    if (repo.manage?.description && repo.description && meta.description !== repo.description) push({ level: 'warn', id: 'meta-drift', message: 'GitHub description differs from the registry.', fix: `node automation/sync-metadata/run.mjs --repo ${name} --apply` });
    const want = topicsFor(repo, registry);
    const missing = want.filter((t) => !meta.topics.includes(t));
    if (repo.manage?.topics && missing.length) push({ level: 'warn', id: 'meta-topics', message: `missing topics: ${missing.join(', ')}.`, fix: `node automation/sync-metadata/run.mjs --repo ${name} --apply` });
  }

  return { name, role: repo.role, findings };
}

export function score(findings) {
  const e = findings.filter((f) => f.level === 'error').length;
  const w = findings.filter((f) => f.level === 'warn').length;
  return Math.max(0, 100 - 10 * e - 3 * w);
}

export function formatText(result) {
  const lines = [`${result.name}: score ${score(result.findings)}/100`];
  for (const f of result.findings) lines.push(`  ${f.level === 'error' ? 'ERROR' : 'warn '} [${f.id}]${f.file ? ' ' + f.file + ':' : ''} ${f.message}${f.fix ? `\n         fix: ${f.fix}` : ''}`);
  if (!result.findings.length) lines.push('  all checks pass');
  return lines.join('\n');
}
