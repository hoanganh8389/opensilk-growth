// [2026-12-31 11:56 PM Johnny Chu - Chu Hoàng Anh] README-OWNER-FIRST — one owner-first template: no campaign / value / scoreboard / footer / contact blocks, contact stays in the header.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadRegistry, loadMessaging, findRepo, blocksFor, readmeTargets, blockLang } from '../automation/lib/core.mjs';
import { auditRepo } from '../automation/lib/audit.mjs';

const registry = loadRegistry();
const { phone, email } = loadMessaging().contact;
const DROPPED = registry.readmeTemplates['owner-first'].omitBlocks;

test('the template drops the bottom contact block with the campaign blocks', () => {
  assert.deepEqual([...DROPPED].sort(), ['campaign', 'contact', 'footer', 'scoreboard', 'value']);
});

test('the three registered product repos use the template and keep only their own extra blocks', () => {
  for (const [name, kinds] of [['open-ketoan', ['faq']], ['open-cake', []], ['open-kiot', []]]) {
    const repo = findRepo(name, registry);
    assert.equal(repo.readmeTemplate, 'owner-first', name);
    assert.deepEqual(blocksFor(repo, registry), kinds, name);
  }
});

test('open-kiot README.md is Vietnamese and README.en.md is English', () => {
  const targets = readmeTargets(findRepo('open-kiot', registry), () => true);
  assert.deepEqual(targets.map((t) => [t.file, blockLang('contact', t)]), [['README.md', 'vi'], ['README.en.md', 'en']]);
});

test('other repos keep their profile blocks', () => {
  const backend = findRepo('open-backend', registry);
  assert.ok(blocksFor(backend, registry).includes('contact'));
});

test('an unknown template name is an error, not a silent full profile', () => {
  assert.throws(() => blocksFor({ name: 'x', role: 'core', readmeTemplate: 'nope' }, registry), /unknown readmeTemplate/);
});

const audit = async (readme) => {
  const files = { 'README.md': readme, 'README.en.md': readme };
  const source = { kind: 'local', files: Object.keys(files), read: async (p) => files[p] ?? null, metadata: async () => null };
  return (await auditRepo({ name: 'open-kiot', source, registry })).findings.map((f) => f.id);
};

test('audit: phone and email above the first section pass; below it they do not', async () => {
  assert.ok(!(await audit(`# K\n> ${phone} ${email}\n\n## A\n`)).includes('header-contact'));
  assert.ok((await audit(`# K\n\n## A\n${phone} ${email}\n`)).includes('header-contact'));
});
