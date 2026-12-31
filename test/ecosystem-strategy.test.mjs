// [2026-12-31 11:12 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — drift gate for the ecosystem canon (BIZCITY-NORTH-STAR-2026-12-31):
// the owner's vision stays verbatim, the Open Backend fields stay their own, every projection points back, and nothing turns into a result claim.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadMessaging } from '../automation/lib/core.mjs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').normalize('NFC');
const m = loadMessaging();
const s = m.ecosystemStrategy;
const VISION_VI = 'Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ.';

test('ecosystem canon: verbatim vision, owner, version, date, and every language', () => {
  assert.equal(s.vision.vi.normalize('NFC'), VISION_VI.normalize('NFC'));
  assert.equal(s.decisionId, 'BIZCITY-NORTH-STAR-2026-12-31');
  assert.match(s.version, /^\d+\.\d+\.\d+$/);
  assert.match(s.asOf, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(s.owner);
  for (const k of ['vision', 'mission', 'promise']) for (const lang of ['vi', 'en', 'zh-CN']) assert.ok(s[k][lang], `${k}.${lang}`);
  assert.deepEqual(s.values.map((v) => v.id), ['V01', 'V02', 'V03', 'V04', 'V05', 'V06']);
  assert.ok(s.objectives.length >= 5 && s.audiencePolicy.every((a) => a.surface && a.leadsWith && a.avoid));
});

test('the ecosystem level does not overwrite the Open Backend level', () => {
  assert.equal(m.vision, 'Anyone can build and own trustworthy software with AI.');
  assert.ok(m.northStar.startsWith('Time and cost'));
  assert.notEqual(m.mission, s.mission.en);
});

// [2026-12-31 11:32 PM Johnny Chu - Chu Hoàng Anh] NORTH-STAR — owner approved the definition 2026-12-31; the value stays unmeasured.
test('the outcome metric is approved as a definition and stays unmeasured until evidence exists', () => {
  assert.equal(s.northStar.metricId, 'VTOC_LIVE');
  assert.equal(s.status.northStar, 'owner_approved_definition');
  assert.equal(s.northStar.baseline, 'UNKNOWN');
  assert.equal(s.status.approvedDate, '2026-12-31');
  assert.equal(s.northStar.evidenceRequired, true);
  assert.equal(s.northStar.gates.length, 6);
  read(s.northStar.definition);
  for (const ref of s.driverRefs) assert.ok(ref.includes('/') ? read(ref) : m[ref], `driver ${ref}`);
});

test('projections point at the canon and carry the vision verbatim where they quote it', () => {
  for (const f of ['AGENTS.md', 'docs/POSITIONING.md', 'docs/POSITIONING.vi.md', 'docs/BRAND.md', 'docs/BRAND.vi.md', 'docs/STRATEGY.md', 'docs/STRATEGY.vi.md', 'docs/north-star/DECISION.md']) {
    assert.ok(read(f).includes(s.decisionId), `${f}: decision id`);
  }
  for (const f of ['AGENTS.md', 'docs/POSITIONING.md', 'docs/POSITIONING.vi.md', 'docs/north-star/DECISION.md']) {
    assert.ok(read(f).includes(VISION_VI.normalize('NFC')), `${f}: vision verbatim`);
  }
  assert.ok(read('docs/POSITIONING.vi.md').includes(s.mission.vi.normalize('NFC')));
  assert.ok(read('docs/POSITIONING.md').includes(s.mission.en));
});

test('"as many as possible" is never turned into a rank or a delivered result', () => {
  const rank = /số 1|số một|dẫn đầu thị trường|đứng đầu|#1\b|number one|market leader/i;
  assert.doesNotMatch(JSON.stringify([s.vision, s.mission, s.promise, s.values, s.objectives, s.northStar]), rank);
});
