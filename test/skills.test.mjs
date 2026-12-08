import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkSkill, checkBuilderSkill } from '../automation/lib/audit.mjs';
import { template } from '../automation/new-skill/run.mjs';

test('builder skills must ask approval and forbid inventing', () => {
  const good = '---\nname: a\ndescription: x\n---\nAsk before any write. Never invent packages.';
  assert.deepEqual(checkBuilderSkill('s', good), []);
  const bad = checkBuilderSkill('s', '---\nname: a\n---\nJust do it.');
  assert.deepEqual(bad.map((f) => f.id).sort(), ['skill-approval', 'skill-no-invent']);
});

test('new-skill template passes every skill rule', () => {
  const { text, description } = template({ name: 'opensilk-pos', job: 'Build a POS (menu, tills, stock)', uses: 'open-silk + open-ketoan', when: 'the user wants a POS or retail checkout' });
  assert.ok(description.length <= 600);
  assert.deepEqual(checkSkill('skills/opensilk-pos/SKILL.md', text), []);
  assert.deepEqual(checkBuilderSkill('skills/opensilk-pos/SKILL.md', text), []);
});

test('brand and length warnings', () => {
  const fm = (name, d) => `---\nname: ${name}\ndescription: ${d}\n---\n`;
  const noBrand = checkSkill('skills/x/SKILL.md', fm('x', 'Does something useful for forty characters long. Use when asked.'));
  assert.ok(noBrand.some((f) => f.id === 'skill-brand'));
  const long = checkSkill('skills/x/SKILL.md', fm('x', 'OpenSilk ' + 'word '.repeat(130) + 'Use when asked.'));
  assert.ok(long.some((f) => f.id === 'skill-description-long'));
});

// [2026-12-08 06:08 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — skill tiếng Việt: "Dùng khi" đạt như "Use when"
test('trigger phrase in English or Vietnamese', () => {
  const fm = (d) => `---\nname: x\ndescription: ${d}\n---\n`;
  const vi = checkSkill('skills/x/SKILL.md', fm('Kiểm chứng từ OpenSilk trước khi nộp vào sổ. Dùng khi app sắp nộp chứng từ.'));
  assert.ok(!vi.some((f) => f.id === 'skill-trigger'));
  const none = checkSkill('skills/x/SKILL.md', fm('Kiểm chứng từ OpenSilk trước khi nộp vào sổ kế toán của doanh nghiệp.'));
  assert.ok(none.some((f) => f.id === 'skill-trigger'));
});
