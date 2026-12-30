// [2026-12-29 10:21 PM Johnny Chu - Chu Hoàng Anh] OBF-1 — the website story (build together, one module per agent) and the current brand in entity descriptions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const json = (p) => JSON.parse(readFileSync(new URL('../' + p, import.meta.url), 'utf8'));
const c = json('brand/messaging.json').collaboration;

test('collaboration: EN and VI have the same shape and no empty text', () => {
  const shape = (v) => (Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v === 'string' && v.trim() ? 'text' : assert.fail('empty text'));
  for (const k of ['position', 'tagline', 'hero', 'model', 'loop']) assert.deepEqual(shape(c[k].en), shape(c[k].vi), k);
});

test('collaboration: hundreds of agents stays a vision, said next to the model', () => {
  assert.equal(c.status, 'vision');
  assert.match(c.model.en.note, /not a number we have measured/);
  assert.match(c.model.vi.note, /chưa phải con số đã đo/);
});

test('entities: names and descriptions use the current brand; the old name lives in aliases', () => {
  for (const e of json('registry/entities.json').entities)
    for (const s of [e.name, e.description.en, e.description.vi])
      assert.ok(!/OpenSilk/.test(s.replace(/formerly OpenSilk|trước đây là OpenSilk/g, '')), e.id + ': ' + s);
});
