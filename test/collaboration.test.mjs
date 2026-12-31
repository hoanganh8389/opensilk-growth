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

// [2026-12-31 01:04 PM Johnny Chu - Chu Hoàng Anh] UJS-4 — owner 2026-12-31: no internal caveat on public pages, so the model text itself must not claim hundreds of agents.
test('collaboration: hundreds of agents stays a vision, never claimed in the public model text', () => {
  assert.equal(c.status, 'vision');
  assert.doesNotMatch(JSON.stringify(c.model), /hundreds|hàng trăm/i);
  for (const l of ['en', 'vi']) assert.equal(c.model[l].note, undefined);
});

test('entities: names and descriptions use the current brand; the old name lives in aliases', () => {
  for (const e of json('registry/entities.json').entities)
    for (const s of [e.name, e.description.en, e.description.vi])
      assert.ok(!/OpenSilk/.test(s.replace(/formerly OpenSilk|trước đây là OpenSilk/g, '')), e.id + ': ' + s);
});
