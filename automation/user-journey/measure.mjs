#!/usr/bin/env node
// [2026-12-30 09:05 PM Johnny Chu - Chu Hoàng Anh] UJS-1 — read-only measurement of the live website for the User Journey Scoreboard: pages, links, placeholders, ten task searches, demo entry points.
//   node automation/user-journey/measure.mjs [--search <path>] [--out <file>]     default search: /tim-kiem/?q=
// It never logs in, submits a form or scores anything. A person reads the result and scores in registry/user-journey.json.
import { writeFileSync } from 'node:fs';
import { parseArgs } from '../lib/core.mjs';

const BASE = 'https://bizcity.vn';
const args = parseArgs(process.argv.slice(2));
const search = typeof args.search === 'string' ? args.search : '/tim-kiem/?q=';
const headers = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0) Chrome/131.0 user-journey-check', 'accept-language': 'vi' };
const t0 = Date.now();
const left = () => Date.now() - t0 < 70000;
// Each query and the page a visitor should reach. A hit = the page is one of the first three results.
const QUERIES = [
  ['phần mềm kế toán mã nguồn mở', '/san-pham/open-ke-toan/'], ['quản lý bán hàng', '/san-pham/open-kiot/'], ['CRM', '/san-pham/open-cake/'],
  ['kho', '/nghiep-vu/ke-toan/'], ['chốt ca lệch tiền két', '/tinh-huong/chot-ca-lech-tien-ket/'], ['cong no', '/nghiep-vu/'],
  ['kiểm kê', '/nghiep-vu/'], ['hoa don', '/nghiep-vu/'], ['khuyến mại', '/nghiep-vu/ban-hang/'], ['cài đặt', '/tu-cai-dat/']
];
const DEMOS = ['https://ketoan.bizcity.vn/', 'https://libedemo.bizcity.vn/twin/'];
const LANG = /bizcity\.vn\/(en|fr|zh|zh-tw|de|es|it|nl|ja|ko)(\/|$)/;

const get = (u, o = {}) => fetch(u, { headers, signal: AbortSignal.timeout(20000), ...o }).catch((e) => ({ status: e.name, text: async () => '' }));
const pool = async (list, n, f) => { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < list.length) await f(list[i++]); })); };
const main = (h) => (h.match(/<main[\s\S]*<\/main>/) || [h])[0];
const text = (h) => h.replace(/<!--[\s\S]*?-->|<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');

const sm = await (await get(`${BASE}/wp-sitemap-bizcityopen-1.xml`)).text();
const urls = [...new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))];
const pages = { total: urls.length, not_200: [], h1_not_one: [], no_canonical: [], no_description: [], placeholder: [], source_note_visible: [] };
const links = new Map();
await pool(urls, 8, async (u) => {
  const r = await get(u, { redirect: 'manual' }); const h = await r.text(); const p = u.slice(BASE.length);
  if (r.status !== 200) return pages.not_200.push(`${p} ${r.status}`);
  if ((h.match(/<h1/g) || []).length !== 1) pages.h1_not_one.push(p);
  if (!/rel="canonical"/.test(h)) pages.no_canonical.push(p);
  if (!/name="description"/.test(h)) pages.no_description.push(p);
  const n = (main(h).match(/Đang soạn/g) || []).length; if (n) pages.placeholder.push(`${p} ${n}`);
  if (/\[20\d\d-\d\d-\d\d \d\d:\d\d [AP]M/.test(text(h))) pages.source_note_visible.push(p);
  for (const m of h.matchAll(/<a\b[^>]*href="([^"#]+)/g)) { let l = m[1].replace(/&#038;|&amp;/g, '&'); if (l.startsWith('/')) l = BASE + l; if (/^https?:/.test(l) && !LANG.test(l) && !l.includes('/cdn-cgi/')) links.set(l, p); }
});
const todo = [...links.keys()].filter((l) => !urls.includes(l)); const link = { total: links.size, checked: 0, broken: [] };
await pool(todo, 16, async (l) => { if (!left()) return; const r = await get(l, { method: /github\.com/.test(l) ? 'HEAD' : 'GET' }); r.body?.cancel?.(); link.checked++; if (r.status !== 200) link.broken.push(`${l} ${r.status} (${links.get(l)})`); });
link.not_checked = todo.length - link.checked;

const searches = [];
await pool(QUERIES, 5, async ([q, want]) => {
  const r = await get(BASE + search + encodeURIComponent(q)); const h = main(await r.text());
  const top = [...new Set([...h.matchAll(/<h[2-4][^>]*>\s*<a[^>]*href="([^"]+)"|<a[^>]*class="card[^"]*"[^>]*href="([^"]+)"|<a[^>]*href="([^"]+)"[^>]*class="plain"/g)].map((m) => (m[1] || m[2] || m[3]).replace(BASE, '')))].slice(0, 3);
  searches.push({ q, want, status: r.status, top, hit: top.some((t) => t.startsWith(want)) });
});
const demos = [];
await pool(DEMOS, 2, async (u) => { const r = await get(u); const h = await r.text(); demos.push({ url: u, status: r.status, final_url: r.url, title: (h.match(/<title>([^<]*)/) || [])[1]?.trim() ?? null }); });

// An English-language browser is redirected to /en/… by the translation plugin; the entry pages must still answer 200.
const english = [];
await pool(['/', '/open-backend/', '/san-pham/', '/nghiep-vu/', '/tinh-huong/', '/tu-cai-dat/', '/dung-thu-mien-phi/', '/marketplace/', '/lien-he/'], 5, async (p) => { const r = await get(BASE + p, { headers: { ...headers, 'accept-language': 'en' } }); r.body?.cancel?.(); if (r.status !== 200) english.push(`${p} → ${r.url.replace(BASE, '')} ${r.status}`); });

const out = { schema: 'bizcity_user_journey_measure@1', measured_at: new Date(t0).toISOString(), seconds: Math.round((Date.now() - t0) / 1000), base: BASE, pages, links: link, english_visitor_broken: english, search: { path: search, hits: searches.filter((s) => s.hit).length, total: QUERIES.length, results: searches.sort((a, b) => a.q.localeCompare(b.q)) }, demos };
const json = JSON.stringify(out, null, 2) + '\n';
if (typeof args.out === 'string') writeFileSync(args.out, json);
console.log(`pages ${pages.total}, not 200: ${pages.not_200.length}, placeholders: ${pages.placeholder.join(', ') || 0}, source notes: ${pages.source_note_visible.join(', ') || 0}\nlinks checked ${link.checked}/${todo.length}, broken: ${link.broken.join(' | ') || 0}\nenglish visitor broken: ${english.join(' | ') || 0}\nsearch ${out.search.hits}/${out.search.total}\n${out.seconds} s`);
process.exit(0);
