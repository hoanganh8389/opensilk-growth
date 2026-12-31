// [2026-12-31 11:34 PM Johnny Chu - Chu Hoàng Anh] README-OWNER-FIRST — open-kiot must not get campaign / value / scoreboard / footer blocks back.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadRegistry, findRepo, blocksFor, readmeTargets, blockLang } from '../automation/lib/core.mjs';

const registry = loadRegistry();
const kiot = findRepo('open-kiot', registry);

test('open-kiot renders only the owner contact block', () => {
  assert.deepEqual(blocksFor(kiot, registry), ['contact']);
});

test('open-kiot README.md is Vietnamese and README.en.md is English', () => {
  const targets = readmeTargets(kiot, () => true);
  assert.deepEqual(targets.map((t) => [t.file, blockLang('contact', t)]), [['README.md', 'vi'], ['README.en.md', 'en']]);
});

test('the override is scoped: other core product repos keep their blocks', () => {
  for (const name of ['open-cake', 'open-pos']) {
    const repo = findRepo(name, registry);
    if (!repo) continue;
    const kinds = blocksFor(repo, registry);
    for (const k of registry.profiles[repo.role].blocks.filter((x) => !(repo.omitBlocks ?? []).includes(x))) assert.ok(kinds.includes(k), `${name} lost ${k}`);
    assert.ok(kinds.includes('campaign') || (repo.omitBlocks ?? []).includes('campaign'));
  }
});
