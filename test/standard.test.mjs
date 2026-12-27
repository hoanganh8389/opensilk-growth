import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadRegistry, loadMessaging, loadKeywords, loadSkills, localSource, hasPath, renderBlock, applyBlock, readBlock, topicsFor } from '../automation/lib/core.mjs';
import { auditRepo, checkClaims, checkSkill, checkBuilderSkill, score } from '../automation/lib/audit.mjs';

test('registries are consistent', () => {
  const reg = loadRegistry();
  const names = new Set(reg.repositories.map((r) => r.name));
  for (const r of reg.repositories) {
    assert.ok(reg.profiles[r.role], `${r.name}: unknown role ${r.role}`);
    assert.ok(r.short?.en && r.short?.vi, `${r.name}: short.en/vi`);
    if (r.description) assert.ok(r.description.length <= 350, `${r.name}: description > 350`);
    assert.ok(topicsFor(r, reg).length <= 20, `${r.name}: > 20 topics`);
    for (const t of topicsFor(r, reg)) assert.match(t, /^[a-z0-9][a-z0-9-]{0,49}$/, `${r.name}: bad topic ${t}`);
  }
  const pins = reg.repositories.filter((r) => r.pin > 0).map((r) => r.pin);
  assert.ok(pins.length <= 6, 'GitHub pins at most 6 repos');
  for (const c of loadKeywords().clusters) for (const t of c.targets) assert.ok(names.has(t), `keyword ${c.id} targets unknown ${t}`);
  for (const s of loadSkills().skills) {
    assert.ok(names.has(s.home), `skill ${s.name}: unknown home ${s.home}`);
    for (const m of s.mirrors) assert.ok(names.has(m), `skill ${s.name}: unknown mirror ${m}`);
  }
  assert.equal(loadKeywords().clusters.filter((c) => c.northStar).length, 1);
});

test('registry descriptions follow the claims policy', () => {
  const m = loadMessaging();
  for (const r of loadRegistry().repositories) {
    const d = r.description ?? r.proposedDescription ?? '';
    assert.deepEqual(checkClaims(r.name, d, m), [], r.name);
  }
});

test('claims: 90% needs a qualifier, forbidden phrases fail', () => {
  assert.equal(checkClaims('a.md', 'Use 90% fewer tokens.').length, 1);
  assert.equal(checkClaims('a.md', 'Targets 90% fewer tokens.').length, 0);
  assert.equal(checkClaims('a.md', 'Giảm 90% token — mục tiêu thiết kế.').length, 0);
  assert.ok(checkClaims('a.md', 'OpenSilk saves 90% of tokens, a target.').some((f) => f.id === 'claims-forbidden'));
  // GEO-1: a style guide that lists what not to say quotes the phrase, it does not claim it
  assert.equal(checkClaims('a.md', '**Không được nói:** "nhanh gấp 10 lần"').length, 0);
  assert.equal(checkClaims('a.md', 'Never say "10x faster".').length, 0);
});

test('skill frontmatter', () => {
  const ok = '---\nname: demo-skill\ndescription: Build demo things on OpenSilk. Use when the user asks for a demo business app.\n---\n# x';
  assert.deepEqual(checkSkill('skills/demo-skill/SKILL.md', ok), []);
  assert.ok(checkSkill('skills/other/SKILL.md', ok).some((f) => f.id === 'skill-name'));
  assert.ok(checkSkill('skills/x/SKILL.md', '# none').some((f) => f.id === 'skill-frontmatter'));
});

test('hasPath patterns', () => {
  const files = ['README.md', 'skills/a/SKILL.md', 'docs/x.md'];
  assert.ok(hasPath(files, 'skills/*/SKILL.md'));
  assert.ok(hasPath(files, 'docs/'));
  assert.ok(!hasPath(files, 'examples/'));
  assert.ok(!hasPath(['skills/a/b/SKILL.md'], 'skills/*/SKILL.md'));
});

test('blocks: insert, then replace in place (idempotent)', () => {
  const readme = '# Kit\n\n**English** · [Tiếng Việt](README.vi.md)\n\nBody\n\n## License\n\nMIT\n';
  const v = renderBlock('value', 'en', 'opensilk-crm-kit');
  const e = renderBlock('ecosystem', 'en', 'opensilk-crm-kit');
  let t = applyBlock(applyBlock(readme, 'value', v), 'ecosystem', e);
  assert.ok(t.indexOf('opensilk:value:start') > t.indexOf('Tiếng Việt'));
  assert.ok(t.indexOf('opensilk:ecosystem:end') < t.indexOf('## License'));
  assert.equal(readBlock(t, 'value'), v);
  assert.equal(applyBlock(applyBlock(t, 'value', v), 'ecosystem', e), t);
  assert.ok(e.includes('**opensilk-crm-kit** (this repo)'));
  assert.ok(renderBlock('value', 'vi', 'x').includes(loadMessaging().vi.oneLiner));
});

test('audit: a compliant kit passes, a bare one fails', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'osg-'));
  const w = (p, s) => { mkdirSync(join(dir, p, '..'), { recursive: true }); writeFileSync(join(dir, p), s); };
  w('README.md', '# OpenSilk CRM Kit\n\n**English** · [Tiếng Việt](README.vi.md)\n\nBuild a CRM with AI agents.\n\n```text\nprompt\n```\n\n## License\n');
  w('README.vi.md', '# OpenSilk CRM Kit\n\n[English](README.md) · **Tiếng Việt**\n\n## Giấy phép\n');
  for (const p of ['AGENTS.md', 'BENCHMARKS.md', 'CHANGELOG.md', 'LICENSE', 'CONTRIBUTING.md', 'examples/README.md', 'docs/README.md', '.github/workflows/opensilk-seo.yml']) w(p, 'x\n');
  w('skills/opensilk-crm/SKILL.md', '---\nname: opensilk-crm\ndescription: Build a CRM on OpenSilk. Use when the user wants contacts, inbox or customer care.\n---\n');
  // GEO-1: a compliant repo also carries docs/geo.json and CITATION.cff
  w('CITATION.cff', 'cff-version: 1.2.0\n');
  w('docs/geo.json', JSON.stringify({ schema: 'opensilk_geo@1', entity_id: 'opensilk-crm-kit', kind: 'kit', name: 'OpenSilk CRM Kit', summary: { en: 'Build a CRM with AI agents on OpenSilk and open-cake.', vi: 'Xây CRM bằng agent AI trên OpenSilk và open-cake.' }, domain: 'crm', intents: ['customer-management'], foundations: [{ entity_id: 'opensilk', version: null }], trust: { standard: null, status: 'unverified', evidence_ref: null, scope: [] }, visibility: 'public' }));
  const before = await auditRepo({ name: 'opensilk-crm-kit', source: localSource(dir) });
  assert.ok(before.findings.some((f) => f.id === 'block-value'));
  for (const p of ['README.md', 'README.vi.md']) {
    let t = readFileSync(join(dir, p), 'utf8');
    for (const k of ['campaign', 'value', 'scoreboard', 'ecosystem', 'footer', 'contact']) t = applyBlock(t, k, renderBlock(k, p.includes('.vi.') ? 'vi' : 'en', 'opensilk-crm-kit')); // SCOREBOARD-0.1: scoreboard block in every profile
    writeFileSync(join(dir, p), t);
  }
  const after = await auditRepo({ name: 'opensilk-crm-kit', source: localSource(dir) });
  assert.deepEqual(after.findings.filter((f) => f.level === 'error'), []);
  assert.equal(score(after.findings), 100);

  const bare = mkdtempSync(join(tmpdir(), 'osg-'));
  writeFileSync(join(bare, 'README.md'), '# x\nWe use 90% fewer tokens.\n');
  const r = await auditRepo({ name: 'opensilk-erp-kit', source: localSource(bare) });
  assert.ok(r.findings.some((f) => f.id === 'file-required'));
  assert.ok(r.findings.some((f) => f.id === 'claims-qualifier'));
});


// [2026-12-15 07:32 PM Johnny Chu - Chu Hoàng Anh] KSN — the footer is the KILL SAAS NOW call to action (owner 2026-12-15), not Clone Everything any more.
test('footer: KILL SAAS NOW call to action, English + Vietnamese when there is no README.vi.md', async () => {
  const { renderFooter, applyBlock, readBlock } = await import('../automation/lib/core.mjs');
  const en = renderFooter('en');
  const kc = loadMessaging().campaign;
  assert.ok(en.includes('## [KILL SAAS NOW](https://github.com/hoanganh8389/' + (kc.published ? kc.repo : kc.fallbackRepo) + ')'), 'call to action: campaign repo once published, else the fallback');
  assert.ok(en.includes('**10 minutes. 90% done. If you want.**'));
  assert.ok(en.includes('Kill one SaaS. Own your business.'));
  for (const r of ['open-cake', 'open-kiot', 'open-pos', 'open-ketoan', 'open-backend']) /* [2026-12-27 11:16 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — repo renamed to open-backend: links follow the GitHub name */ assert.ok(en.includes('https://github.com/hoanganh8389/' + r), r);
  assert.ok(en.includes('Powered by Open Backend')) /* [2026-12-27 10:34 PM Johnny Chu - Chu Hoàng Anh] OBM-1 — owner 2026-12-27: OpenSilk becomes Open Backend; category = experience-driven backend (docs/OPEN-BACKEND-MIGRATION.md). */;
  assert.ok(!en.includes('## [Clone Everything]'), 'Clone Everything is no longer the footer campaign');
  assert.ok(en.includes('[Clone Everything](https://github.com/hoanganh8389/clone-everything)'), 'it stays linked as a tool (search alias)');
  assert.ok(en.includes('Start with 90% done.'), 'old keyword kept');
  const both = renderFooter('both');
  assert.ok(both.includes('**90% đã xong, nếu bạn muốn.**') && both.includes('If you want.'));
  const text = applyBlock('# x\n\n## License\n\nMIT\n', 'footer', en);
  assert.ok(text.trimEnd().endsWith('<!-- opensilk:footer:end -->'), 'footer is the last block');
  assert.equal(readBlock(text, 'footer'), en);
});

// [2026-12-07 11:34 AM Johnny Chu - Chu Hoàng Anh] TRUST-FIRST — capabilities block: every row has a status and evidence; EN + VI render; Dual Trust both sides.
test('capabilities block: status + evidence on every row, EN + VI, Dual Trust, honest counts', async () => {
  const { renderCapabilities, CAPABILITY_STATUS } = await import('../automation/lib/core.mjs');
  const m = loadMessaging();
  assert.equal(m.capabilities.items.length, 20);
  for (const x of m.capabilities.items) {
    assert.ok(CAPABILITY_STATUS[x.status], `${x.id} status`);
    assert.ok(x.evidence && !x.evidence.startsWith('/'), `${x.id} evidence`);
    assert.ok(x.problem.en && x.problem.vi, `${x.id} problem`);
    if (x.status !== 'shipped') assert.ok(x.note?.en && x.note?.vi, `${x.id}: a partial / external capability names its gap`);
  }
  for (const vi of [false, true]) {
    const b = renderCapabilities(vi, m, 'hoanganh8389');
    for (const x of m.capabilities.items) assert.ok(b.includes(x.name), x.name);
    assert.match(b, /Technical Trust · Open Backend Core/);
    assert.match(b, /Business Trust · Business Specs \+ Open-Kế Toán/);
    assert.match(b, /TRUST-SCOREBOARD\.md/);
    assert.doesNotMatch(b, /certified|chứng nhận đạt|100\s?%/i);
  }
});

// [2026-12-14 12:12 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — the pitch block is now the hero: EN + VI share rows, 90% is a target, no placeholder left.
test('pitch block: EN / VI share the rows, 90% is a target, no unfilled placeholder', async () => {
  const { renderPitch, loadMessaging } = await import('../automation/lib/core.mjs');
  const m = loadMessaging();
  const rows = (b) => b.split('\n').filter((l) => l.startsWith('|')).length;
  assert.equal(rows(renderPitch(false, m, 'o')), rows(renderPitch(true, m, 'o')));
  for (const vi of [false, true]) {
    const b = renderPitch(vi, m, 'o');
    assert.ok(/90%[^\n]*(target|mục tiêu)/.test(b), '90% qualified');
    assert.ok(!/\{\w+\}/.test(b), 'no unfilled placeholder');
    for (const s of ['agentless-skill', 'clone-everything', 'excel-to-anything', 'screenshot-to-anything', 'html-to-anything', 'opensilk-skills']) assert.ok(b.includes(`/o/${s}`), s);
  }
});

// [2026-12-07 08:35 PM Johnny Chu - Chu Hoàng Anh] OWNER-CONTACT — contact block: name, phone, email, every link; last in the README, below the footer.
test('contact block: owner contact, below the footer, EN / VI / both', async () => {
  const { renderBlock, applyBlock, loadMessaging } = await import('../automation/lib/core.mjs');
  const c = loadMessaging().contact;
  for (const lang of ['en', 'vi', 'both']) {
    const b = renderBlock('contact', lang, 'x');
    for (const s of [c.name, c.phone, c.email, ...c.links]) assert.ok(b.includes(s), `${lang}: ${s}`);
  }
  let md = '# X\n\ntext\n';
  md = applyBlock(md, 'contact', 'C');
  md = applyBlock(md, 'footer', 'F');
  assert.ok(md.indexOf('opensilk:footer:start') < md.indexOf('opensilk:contact:start'), 'footer above contact');
  assert.ok(md.trimEnd().endsWith('<!-- opensilk:contact:end -->'), 'contact is last');
});
