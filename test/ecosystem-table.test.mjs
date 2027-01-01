// [2027-01-01 10:55 PM Johnny Chu - Chu Hoàng Anh] BIZCITY-LEARNING — repos with ecosystemTable: false stay out of the generated table.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadRegistry, renderBlock } from '../automation/lib/core.mjs';

test('ecosystemTable: false keeps a repo out of the ecosystem block', () => {
  const registry = loadRegistry();
  assert.equal(registry.repositories.find((r) => r.name === 'bizcity-learning').ecosystemTable, false);
  const block = renderBlock('ecosystem', 'en', 'opensilk-skills', { registry });
  assert.ok(!block.includes('bizcity-learning'));
  assert.ok(block.includes('open-ketoan'));
});
