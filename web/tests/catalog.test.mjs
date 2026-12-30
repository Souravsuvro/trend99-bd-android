import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Smoke checks independent of build tools; full component tests are a follow-up.
const source = readFileSync(new URL('../src/catalog.ts', import.meta.url), 'utf8');
test('catalog module declares demo data, search and cart total helpers', () => {
  assert.match(source, /export const products/);
  assert.match(source, /export function searchProducts/);
  assert.match(source, /export function cartTotal/);
});
test('preview HTML exposes viewport and root mount point', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /name="viewport"/);
  assert.match(html, /id="root"/);
});
