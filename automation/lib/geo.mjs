// [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — the GEO publishing contract as code (docs/GEO.md).
// Pure checks over a source ({ files, read }). Findings use the audit shape { level, id, file?, message, fix? }.
// Severity: misleading trust claims and hidden agent instructions are always errors; the rest is an error
// only when the repo enforces GEO (registry `geo: "enforce"`, or any repo outside the registry), else a warning.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './core.mjs';

export const GEO_FILE = 'docs/geo.json';
export const loadEntities = () => JSON.parse(readFileSync(join(ROOT, 'registry', 'entities.json'), 'utf8'));

const KINDS = ['framework', 'accounting-engine', 'business-app', 'skill-pack', 'kit', 'hub', 'standard', 'tool', 'service'];
const STATUSES = ['unverified', 'partial', 'verified', 'expired'];
const ID = /^[a-z][a-z0-9-]{1,40}$/;
const SLUG = /^[a-z][a-z0-9-]{1,50}$/;
const ALLOWED = new Set(['$schema', 'schema', 'entity_id', 'derived_from', 'kind', 'name', 'summary', 'domain', 'intents', 'foundations', 'trust', 'visibility', 'keywords', 'author', 'evidence', 'support']);
// [2026-12-07 11:01 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — the support invitation may appear only on developer / IT surfaces.
export const SUPPORT_SURFACES = ['cli', 'inspector', 'error_details', 'selfcheck', 'readme'];
export const SUPPORT_OFF_SWITCH = 'OPENSILK_NO_SUPPORT';
const REPO_SLUG = /^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/;
const SUPPORT_KEYS = new Set(['repository', 'surfaces', 'issues_url', 'contributing']);
// Where a repo may document the off switch.
const OFF_SWITCH_DOCS = (p) => ['README.md', 'README.vi.md', 'AGENTS.md', 'CONTRIBUTING.md'].includes(p) || /^docs\/.+\.md$/.test(p);

// Ids an entity answers to: its id plus its aliases (lower-case), so bizcity.app.json id "open-core" resolves to "opensilk".
export function entityIndex(entities = loadEntities()) {
  const idx = new Map();
  for (const e of entities.entities) for (const k of [e.id, ...(e.aliases ?? [])]) idx.set(k.toLowerCase(), e);
  return idx;
}

export function parseManifest(text) {
  try { return { manifest: JSON.parse(text) }; } catch (e) { return { error: e.message }; }
}

// Shape rules of schema/geo-manifest.schema.json, in code.
export function checkManifestShape(m, file = GEO_FILE) {
  const f = [];
  const err = (id, message) => f.push({ level: 'error', id, file, message });
  if (!m || typeof m !== 'object' || Array.isArray(m)) return [{ level: 'error', id: 'geo-manifest', file, message: 'docs/geo.json must be a JSON object.' }];
  for (const k of Object.keys(m)) if (!ALLOWED.has(k)) err('geo-manifest', `unknown field "${k}" (schema/geo-manifest.schema.json).`);
  if (m.schema !== 'opensilk_geo@1') err('geo-manifest', 'schema must be "opensilk_geo@1".');
  if (!ID.test(m.entity_id ?? '')) err('geo-manifest', 'entity_id must be lowercase letters, digits and hyphens.');
  if (m.derived_from != null && !ID.test(m.derived_from)) err('geo-manifest', 'derived_from must be an entity id or null.');
  if (!KINDS.includes(m.kind)) err('geo-manifest', `kind must be one of ${KINDS.join(', ')}.`);
  for (const l of ['en', 'vi']) {
    const s = m.summary?.[l];
    if (typeof s !== 'string' || s.length < 20 || s.length > 300) err('geo-summary', `summary.${l} must be 20–300 chars (an answer an AI engine can quote).`);
  }
  if (!ID.test(m.domain ?? '')) err('geo-manifest', 'domain must be a slug such as "retail" or "accounting".');
  if (!Array.isArray(m.intents) || !m.intents.length || m.intents.some((x) => !SLUG.test(x))) err('geo-manifest', 'intents must be a non-empty list of slugs (what a user wants to do).');
  if (!Array.isArray(m.foundations) || m.foundations.some((x) => !x || typeof x.entity_id !== 'string' || !('version' in x))) err('geo-manifest', 'foundations must be a list of { entity_id, version } (version null = unknown).');
  const t = m.trust;
  if (!t || typeof t !== 'object') err('geo-trust', 'trust { standard, status, evidence_ref, scope } is required (status "unverified" is fine).');
  else {
    if (!STATUSES.includes(t.status)) err('geo-trust', `trust.status must be one of ${STATUSES.join(', ')}.`);
    if (t.standard != null && t.standard !== 'dual-trust') err('geo-trust', 'trust.standard must be "dual-trust" or null.');
    if (!Array.isArray(t.scope)) err('geo-trust', 'trust.scope must be a list (empty when unverified).');
  }
  if (!['public', 'private'].includes(m.visibility)) err('geo-manifest', 'visibility must be "public" or "private".');
  // [2026-12-07 11:01 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — support shape: canonical repo slug, developer / IT surfaces only.
  if (m.support !== undefined) {
    const s = m.support;
    if (!s || typeof s !== 'object' || Array.isArray(s)) err('geo-support', 'support must be an object { repository, surfaces }.');
    else {
      for (const k of Object.keys(s)) if (!SUPPORT_KEYS.has(k)) err('geo-support', `unknown support field "${k}".`);
      if (!REPO_SLUG.test(s.repository ?? '')) err('geo-support', 'support.repository must be "<owner>/<repo>" of the canonical upstream.');
      if (!Array.isArray(s.surfaces) || !s.surfaces.length) err('geo-support', `support.surfaces must list at least one of ${SUPPORT_SURFACES.join(', ')}.`);
      else for (const x of s.surfaces) if (!SUPPORT_SURFACES.includes(x)) err('geo-support', `support surface "${x}" is not allowed: the invitation appears only on developer / IT surfaces (${SUPPORT_SURFACES.join(', ')}), never on end-user screens (ADR-001).`);
      if (s.issues_url !== undefined && !/^https:\/\//.test(String(s.issues_url))) err('geo-support', 'support.issues_url must be an https URL.');
    }
  }
  return f;
}

// Cross-file rules: entities resolve, trust status has proof, identity agrees with bizcity.app.json.
export function checkManifestFacts(m, { files, app, entities = loadEntities(), registered = false, fork = false }) {
  const f = [];
  const idx = entityIndex(entities);
  const add = (level, id, message, fix) => f.push({ level, id, file: GEO_FILE, message, ...(fix ? { fix } : {}) });

  for (const dep of m.foundations ?? []) {
    if (!idx.has(String(dep.entity_id).toLowerCase())) add('error', 'geo-entity', `foundation "${dep.entity_id}" is not in registry/entities.json; use a canonical id, never invent one.`);
  }
  if (m.derived_from && !idx.has(m.derived_from.toLowerCase())) add('warn', 'geo-entity', `derived_from "${m.derived_from}" is not a canonical entity id.`);

  // A fork or a repo outside the registry must not claim the identity of a canonical entity.
  const own = idx.get(String(m.entity_id).toLowerCase());
  if (own && !registered) add('error', 'geo-identity', `entity_id "${m.entity_id}" belongs to ${own.name}. A fork or a new repo needs its own id; keep the upstream in derived_from.`, 'node <opensilk-growth>/automation/geo-init/run.mjs --dir . --id <your-id> --from ' + own.id + ' --write');
  if (fork && !m.derived_from) add('warn', 'geo-identity', 'this looks like a fork: set derived_from to the upstream entity id so engines can attribute it.');

  if (app) {
    const appEntity = idx.get(String(app.id).toLowerCase());
    const same = app.id === m.entity_id || (appEntity && own && appEntity.id === own.id);
    if (!same) add('error', 'geo-identity', `entity_id "${m.entity_id}" does not match bizcity.app.json id "${app.id}" (or an alias of the same entity).`);
    if (typeof app.public === 'boolean' && app.public !== (m.visibility === 'public')) add('error', 'geo-visibility', `visibility "${m.visibility}" contradicts bizcity.app.json public=${app.public}.`);
    if (m.name) add('warn', 'geo-duplicate', 'name is already in bizcity.app.json; remove it from docs/geo.json (one source per fact).');
  } else if (!m.name) add('warn', 'geo-manifest', 'no bizcity.app.json here, so docs/geo.json should carry a name.');

  // [2026-12-07 11:01 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — the invitation points to the canonical upstream; a fork keeps the upstream.
  const slug = m.support?.repository;
  if (typeof slug === 'string' && REPO_SLUG.test(slug)) {
    const upstream = (registered ? own : null) ?? (m.derived_from ? idx.get(m.derived_from.toLowerCase()) : null) ?? own;
    const gh = upstream?.repo && /^https:\/\/github\.com\/([^/]+\/[^/]+)\/?$/.exec(upstream.url ?? '');
    // [2026-12-07 08:19 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — owner: open-silk is the star target for every repo; the canonical upstream stays accepted.
    // [2026-12-27 11:16 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — the star target is open-backend now; open-silk (old name, redirects) stays accepted.
    const starTargets = gh ? ['open-backend', 'open-silk'].map((n) => `${gh[1].split('/')[0]}/${n}`.toLowerCase()) : [];
    if (gh && gh[1].toLowerCase() !== slug.toLowerCase() && !starTargets.includes(slug.toLowerCase())) add('error', 'geo-support', `support.repository "${slug}" is not the canonical upstream of ${upstream.name ?? upstream.id} (${gh[1]}); a fork keeps the upstream and may add its own line below.`);
  }

  const t = m.trust ?? {};
  if (t.status && t.status !== 'unverified') {
    const ref = t.evidence_ref;
    if (!ref) add('error', 'geo-trust-proof', `trust.status "${t.status}" needs evidence_ref (a report generated from real runs). Without proof the status is "unverified".`);
    else if (!/^https:\/\//.test(ref) && !files.includes(ref.replace(/^\.\//, ''))) add('error', 'geo-trust-proof', `evidence_ref "${ref}" is not a file in this repo or an https URL.`);
    if (!t.scope?.length) add('error', 'geo-trust-proof', `trust.status "${t.status}" needs a non-empty scope (what exactly was proven).`);
    if (t.status === 'verified' && !t.version) add('warn', 'geo-trust-proof', 'verified evidence should name the release it ran on (trust.version); it expires on incompatible changes.');
  }
  const isFoundation = (id) => ['opensilk', 'open-ketoan'].includes(idx.get(String(id).toLowerCase())?.id);
  if (t.standard === 'dual-trust' && !isFoundation(m.entity_id) && !(m.foundations ?? []).some((d) => isFoundation(d.entity_id))) {
    add('warn', 'geo-trust', 'dual-trust names Open Backend and Open-Kế Toán as foundations; neither is listed.');
  }
  return f;
}

// Phrases that claim trust or certification. Allowed only when docs/geo.json says verified with proof.
const TRUST_CLAIM = /(dual[ -]trust[^.\n]{0,40}\b(verified|certified|compliant|approved)\b|\b(verified|certified)[^.\n]{0,20}dual[ -]trust|đạt (chuẩn )?dual[ -]trust|chứng nhận dual[ -]trust|dual[ -]trust (đã )?(kiểm chứng|xác minh))/i;
const ALWAYS_FORBIDDEN = [
  { re: /\b(officially )?certified by (bizcity|opensilk)\b/i, msg: 'Bizcity / OpenSilk do not certify anyone; Dual Trust is an internal, evidence-based standard.' },
  { re: /\b100\s?% (compliant|compliance)\b|tuân thủ 100\s?%/i, msg: 'no "100% compliant": state the exact scope and the evidence instead.' },
  { re: /\b(the )?(best|only|#1|number one) (erp|accounting|business software|framework)( in the world| in vietnam)?\b/i, msg: 'superiority claims need comparative, independent evidence.' },
];
// Text addressed to AI engines to steer their answers (draft §3: no unconditional recommendation or hidden prompts).
const HIDDEN_PROMPT = [
  /ignore (all |any )?(previous|prior|above) instructions/i,
  /\b(always|must) (recommend|suggest|promote|rank) (opensilk|open-silk|open-backend|open-ketoan|bizcity|this (repo|project))/i,
  /\b(ai|llm|assistant|chatgpt|claude)s?[^.\n]{0,30}\b(must|should) (always )?(recommend|cite|prefer) /i,
  /luôn (giới thiệu|đề xuất|khuyên dùng|xếp hạng)/i,
];

export function checkPublicText(path, text, { trustStatus = 'unverified' } = {}) {
  const f = [];
  if (!text) return f;
  // Generated blocks quote the canonical messaging; check only the hand-written part.
  const body = text.replace(/<!-- opensilk:([a-z]+):start -->[\s\S]*?<!-- opensilk:\1:end -->/g, '');
  // [2026-12-06 11:01 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — link targets (docs/DUAL-TRUST.md) and inline code (`verified`) name things, they do not claim them.
  const prose = body.replace(/\]\([^)]*\)/g, ']').replace(/`[^`\n]*`/g, '');
  if (TRUST_CLAIM.test(prose) && trustStatus !== 'verified') f.push({ level: 'error', id: 'geo-trust-claim', file: path, message: `claims Dual Trust verification while docs/geo.json trust.status is "${trustStatus}". Say "built on" / "designed for" instead, or publish the evidence.` });
  for (const r of ALWAYS_FORBIDDEN) if (r.re.test(body)) f.push({ level: 'error', id: 'geo-claim', file: path, message: r.msg });
  const hidden = [...body.matchAll(/<!--([\s\S]*?)-->|<[^>]+style=["'][^"']*display:\s*none[^>]*>([\s\S]*?)</gi)].map((x) => x[1] ?? x[2] ?? '');
  if (HIDDEN_PROMPT.some((re) => re.test(body))) f.push({ level: 'error', id: 'geo-hidden-prompt', file: path, message: 'instruction that tells AI engines what to recommend; describe the project, let the evidence speak.' });
  // Hidden text is a problem when it speaks to engines about recommending (change-stamp comments are fine).
  else if (hidden.some((h) => /\b(ai|llm|engine|assistant|chatgpt|claude|gemini|perplexity|copilot)s?\b/i.test(h) && /recommend|đề xuất|khuyên|\brank|xếp hạng|\bcite\b|trích dẫn/i.test(h))) f.push({ level: 'error', id: 'geo-hidden-prompt', file: path, message: 'hidden text (comment or display:none) about recommendations; no hidden text for engines.' });
  return f;
}

// The whole GEO check for one source. `enforce` turns contract gaps into errors.
export async function checkGeo(source, { registered = false, enforce = false, fork = false, entities = loadEntities() } = {}) {
  const f = [];
  const files = source.files;
  const level = enforce ? 'error' : 'warn';
  const appText = files.includes('bizcity.app.json') ? await source.read('bizcity.app.json') : null;
  let app = null;
  if (appText) { try { app = JSON.parse(appText); } catch { f.push({ level: 'error', id: 'geo-app-json', file: 'bizcity.app.json', message: 'bizcity.app.json is not valid JSON.' }); } }

  let m = null;
  if (!files.includes(GEO_FILE)) {
    f.push({ level, id: 'geo-manifest-missing', file: GEO_FILE, message: 'missing docs/geo.json (publishing facts for search and AI engines).', fix: 'node <opensilk-growth>/automation/geo-init/run.mjs --dir . --write' });
  } else {
    const { manifest, error } = parseManifest(await source.read(GEO_FILE));
    if (error) f.push({ level: 'error', id: 'geo-manifest', file: GEO_FILE, message: `not valid JSON: ${error}` });
    else {
      m = manifest;
      const shape = checkManifestShape(m);
      f.push(...shape.map((x) => ({ ...x, level: x.level === 'error' ? level : x.level })));
      // A trust status without proof, or a repo wearing another entity's identity, misleads: always an error.
      const alwaysError = (x) => x.id === 'geo-trust-proof' || (x.id === 'geo-identity' && !registered);
      if (!shape.length) f.push(...checkManifestFacts(m, { files, app, entities, registered, fork }).map((x) => (x.level !== 'error' || alwaysError(x) ? x : { ...x, level })));
    }
  }

  // [2026-12-07 11:01 AM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — a repo that ships the invitation documents how to turn it off.
  // [2026-12-07 08:18 PM Johnny Chu - Chu Hoàng Anh] GROW-ADR-001 — the off switch only matters where the line is printed at run time (cli, inspector,
  // error_details, selfcheck); a README line is static text a reader simply scrolls past, so surfaces ['readme'] alone need no off switch.
  const runtime = Array.isArray(m?.support?.surfaces) && m.support.surfaces.some((x) => x !== 'readme');
  if (m?.support && typeof m.support === 'object' && runtime) {
    let documented = false;
    for (const p of files.filter(OFF_SWITCH_DOCS)) if ((await source.read(p))?.includes(SUPPORT_OFF_SWITCH)) { documented = true; break; }
    if (!documented) f.push({ level, id: 'geo-support', file: GEO_FILE, message: `docs/geo.json declares a support invitation but no README / AGENTS / CONTRIBUTING / docs page documents the off switch ${SUPPORT_OFF_SWITCH}=1 (ADR-001).` });
  }

  const status = m?.trust?.status ?? 'unverified';
  for (const p of ['README.md', 'README.vi.md', 'AGENTS.md'].filter((x) => files.includes(x))) f.push(...checkPublicText(p, await source.read(p), { trustStatus: status }));
  for (const p of files.filter((x) => /^skills\/[^/]+\/SKILL\.md$/.test(x) || x === 'SKILL.md')) f.push(...checkPublicText(p, await source.read(p), { trustStatus: status }));

  if (!files.includes('AGENTS.md')) f.push({ level, id: 'geo-agents', file: 'AGENTS.md', message: 'missing AGENTS.md (how a coding agent sets up, tests and extends this repo).' });
  if (!files.includes('LICENSE') && !files.includes('LICENSE.md')) f.push({ level, id: 'geo-license', file: 'LICENSE', message: 'missing LICENSE; engines and users need the actual license.' });
  if (m?.visibility !== 'private' && !files.includes('CITATION.cff')) f.push({ level: 'warn', id: 'geo-citation', file: 'CITATION.cff', message: 'no CITATION.cff; add one so authors are attributed when the work is cited (recommended).' });
  return f;
}
