// [2026-12-27 06:43 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-5 — translation-drift gate (Lane 4): one source edition, every other edition says
//   which source it was translated from (`<!-- opensilk:i18n source=<hash> -->`), and must keep the same skeleton: headings per level,
//   code blocks, external links, and a link to every other edition (a stale marker is a warning). Generated blocks (<!-- opensilk:* --> markers) are excluded — the
//   block generator keeps those in step already. A vi edition without the marker is not checked (no surprise regression for existing repos);
//   a zh-CN edition must carry it. Pure functions; audit.mjs turns the findings into audit errors / warnings.
import { createHash } from 'node:crypto';

const MARK = /<!-- opensilk:i18n source=([0-9a-f]{12}) -->/;
const BLOCK = /<!-- opensilk:([a-z-]+):start -->[\s\S]*?<!-- opensilk:\1:end -->/g;

/** Text outside the generated blocks and outside the i18n marker, line endings normalised. */
export function ownText(text) {
  return String(text).replace(/\r\n/g, '\n').replace(BLOCK, '').replace(MARK, '').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
}
/** Source hash an edition must quote: first 12 hex of sha256 of the source edition's own text. */
export const sourceHash = (text) => createHash('sha256').update(ownText(text)).digest('hex').slice(0, 12);
export const markerOf = (text) => String(text).match(MARK)?.[1] ?? null;
export const markerLine = (hash) => `<!-- opensilk:i18n source=${hash} -->`;

/** Skeleton of one edition: headings per level, fenced code blocks, external link targets. */
export function skeleton(text) {
  const t = ownText(text);
  const noCode = t.replace(/```[\s\S]*?```/g, '');
  const headings = [1, 2, 3, 4].map((n) => (noCode.match(new RegExp(`^${'#'.repeat(n)} `, 'gm')) ?? []).length);
  const code = (t.match(/^```/gm) ?? []).length / 2;
  const links = [...new Set([...noCode.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]))].sort();
  return { headings, code, links };
}

/**
 * Compare editions. `editions`: [{ file, lang, text }], the source first (registry order: README.md).
 * Returns findings: { level: 'error'|'warn', id, file, message }.
 */
export function checkDrift(editions) {
  const out = [];
  if (editions.length < 2) return out;
  const [src, ...rest] = editions;
  const hash = sourceHash(src.text);
  const s = skeleton(src.text);
  for (const e of editions) {
    for (const other of editions) {
      if (other.file !== e.file && !e.text.includes(`(${other.file})`) && !e.text.includes(`"${other.file}"`)) {
        out.push({ level: 'warn', id: 'lang-switch', file: e.file, message: `${e.file} does not link ${other.file}.` });
      }
    }
  }
  for (const e of rest) {
    const mark = markerOf(e.text);
    const required = e.lang === 'zh-CN';
    if (!mark) {
      if (required) out.push({ level: 'error', id: 'i18n-source', file: e.file, message: `${e.file} has no translation source marker; add ${markerLine(hash)} after the language switch.` });
      continue;
    }
    // [2026-12-27 06:45 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-5 — a stale edition is a warning (an English edit must not break CI); the skeleton is
    //   compared only when the edition claims to be current, where a mismatch is an error.
    if (mark !== hash) { out.push({ level: 'warn', id: 'i18n-stale', file: e.file, message: `${e.file} was translated from ${mark}, the ${src.file} source is now ${hash}: update the translation, then the marker.` }); continue; }
    const k = skeleton(e.text);
    if (k.headings.join() !== s.headings.join()) out.push({ level: 'error', id: 'i18n-headings', file: e.file, message: `headings per level ${k.headings.join('/')} ≠ ${src.file} ${s.headings.join('/')}.` });
    if (k.code !== s.code) out.push({ level: 'error', id: 'i18n-code', file: e.file, message: `${k.code} code blocks ≠ ${s.code} in ${src.file}.` });
    const missing = s.links.filter((u) => !k.links.includes(u));
    if (missing.length) out.push({ level: 'error', id: 'i18n-links', file: e.file, message: `links missing compared with ${src.file}: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? ' …' : ''}.` });
  }
  return out;
}
