// [2026-12-10 12:30 AM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-D — retail content drafts stay inside the claims policy and in two languages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { loadMessaging } from '../automation/lib/core.mjs';
import { checkClaims } from '../automation/lib/audit.mjs';

const dir = new URL('../content/retail/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.md'));
const m = loadMessaging();

test('every retail content file passes the claim gate', () => {
  assert.ok(files.length >= 8);
  for (const f of files) assert.deepEqual(checkClaims(`content/retail/${f}`, readFileSync(new URL(f, dir), 'utf8'), m), [], f);
});

test('every retail content file has its other language and links it', () => {
  for (const f of files.filter((x) => !x.endsWith('.vi.md'))) {
    const vi = f.replace(/\.md$/, '.vi.md');
    assert.ok(files.includes(vi), `${f} has ${vi}`);
    assert.ok(readFileSync(new URL(f, dir), 'utf8').includes(vi), `${f} links ${vi}`);
    assert.ok(readFileSync(new URL(vi, dir), 'utf8').includes(`(${f})`), `${vi} links ${f}`);
  }
});

test('the expert title is used verbatim and drafts say they need approval', () => {
  const x = m.retailLeadership.expert;
  assert.ok(readFileSync(new URL('LANDING-AND-PROFILE.md', dir), 'utf8').includes(x.en.title));
  assert.ok(readFileSync(new URL('LANDING-AND-PROFILE.vi.md', dir), 'utf8').includes(x.vi.title));
  for (const f of ['CONTENT-PLAN.md', 'LANDING-AND-PROFILE.md']) assert.match(readFileSync(new URL(f, dir), 'utf8'), /owner approval/);
  for (const f of ['CONTENT-PLAN.vi.md', 'LANDING-AND-PROFILE.vi.md']) assert.match(readFileSync(new URL(f, dir), 'utf8'), /chủ duyệt/);
});
