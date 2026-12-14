// [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE — entry page rule
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditRepo, BUSINESS_SPEC_HOME } from '../automation/lib/audit.mjs';

const PAGE = 'AI-DOC-TRUOC-KHI-VIET-TAI-LIEU-NGHIEP-VU/README.md';
const source = (over = {}) => {
  const t = { 'README.md': `# x\n[a](${PAGE})`, 'README.en.md': `# x\n[a](${PAGE})`, [PAGE]: `https://raw.githubusercontent.com/${BUSINESS_SPEC_HOME}KHUON.md\n20. Bàn giao Silk và nguồn\nconfirmed, open_decisions, blocking`, ...over };
  for (const k of Object.keys(t)) if (t[k] === null) delete t[k];
  return { kind: 'local', files: Object.keys(t), read: async (p) => t[p] ?? null, metadata: async () => null };
};
const found = async (over) => (await auditRepo({ name: 'open-ketoan', source: source(over) })).findings.filter((f) => f.id === 'business-spec');

test('business-spec: entry page linked from every README and pointing at open-silk passes', async () => assert.deepEqual(await found(), []));
test('business-spec: missing page is an error', async () => assert.equal((await found({ [PAGE]: null }))[0].level, 'error'));
test('business-spec: page pointing elsewhere is an error', async () => assert.equal((await found({ [PAGE]: 'my own template' })).length, 1));
test('business-spec: README without the link is an error', async () => assert.equal((await found({ 'README.en.md': '# x' }))[0].file, 'README.en.md'));
test('business-spec: page without the titles to copy is an error', async () => assert.match((await found({ [PAGE]: BUSINESS_SPEC_HOME }))[0].message, /20 section titles/));
