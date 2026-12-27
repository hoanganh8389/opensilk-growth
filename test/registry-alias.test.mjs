// [2026-12-27 10:30 PM Johnny Chu - Chu Hoàng Anh] OBM-G6 — the open-silk entry keeps its canonical key; open-backend is an alias; after the GitHub rename only
//   `github` changes, and every generated link follows it without a second entry (docs/OPEN-BACKEND-MIGRATION.md §4, §6 G6).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalName, findRepo, githubName, loadRegistry, renderBlock } from '../automation/lib/core.mjs';

const registry = loadRegistry();
// [2026-12-27 11:17 PM Johnny Chu - Chu Hoàng Anh] OBM-3 — the repo was renamed on 2026-12-27: the registry now says github = open-backend; `beforeRename` simulates the old state (rollback path).
const beforeRename = () => {
  const r = structuredClone(registry);
  r.repositories.find((x) => x.name === 'open-silk').github = 'open-silk';
  return r;
};
const renamed = () => registry;

test('open-backend resolves to the one open-silk entry, no duplicate', () => {
  assert.equal(findRepo('open-backend', registry), findRepo('open-silk', registry));
  assert.equal(canonicalName('open-backend', registry), 'open-silk');
  assert.equal(registry.repositories.filter((r) => r.name === 'open-silk' || r.name === 'open-backend').length, 1);
  assert.equal(canonicalName('some-other-repo', registry), 'some-other-repo');
});

test('before the rename (rollback state) every link points to open-silk', () => {
  const old = beforeRename();
  assert.equal(githubName('open-silk', old), 'open-silk');
  assert.equal(githubName('open-backend', old), 'open-silk');
  const block = renderBlock('ecosystem', 'en', 'open-ketoan', { registry: old });
  assert.match(block, /github\.com\/hoanganh8389\/open-silk\)/);
  assert.doesNotMatch(block, /open-backend/);
});

test('after the rename (github = open-backend) links follow, the key does not', () => {
  const r = renamed();
  assert.equal(githubName('open-silk', r), 'open-backend');
  assert.equal(canonicalName('open-backend', r), 'open-silk');
  const block = renderBlock('ecosystem', 'en', 'open-ketoan', { registry: r });
  assert.match(block, /\[open-backend\]\(https:\/\/github\.com\/hoanganh8389\/open-backend\)/);
  assert.doesNotMatch(block, /github\.com\/hoanganh8389\/open-silk\)/);
  // the active registry is restored after rendering
  assert.match(renderBlock('ecosystem', 'en', 'open-ketoan', { registry: beforeRename() }), /hoanganh8389\/open-silk\)/);
});
