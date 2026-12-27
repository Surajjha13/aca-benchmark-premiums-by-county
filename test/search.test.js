import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { run } from '../lib/search.js';
const data = JSON.parse(readFileSync(new URL('../data/county-premiums.json', import.meta.url)));

test('five states and every county once', () => {
  assert.equal(data.length, 592);
  assert.equal(new Set(data.map((r) => r.fips)).size, 592);
  assert.ok(data.every((r) => /^\d{5}$/.test(r.fips) && r.benchmark_2027 >= r.lowest_silver_2027));
});
test('change is 2027 minus 2026', () => data.filter((r) => r.benchmark_2026).forEach((r) => assert.ok(Math.abs(r.benchmark_2027 - r.benchmark_2026 - r.change) < 0.011)));
test('search and order', () => {
  assert.equal(run('12001', {}, data).rows[0].cells[0], 'Alachua');
  assert.equal(run('', { state: 'FL' }, data).rows.length, 67);
  const high = run('', { sort: 'high' }, data).rows.map((r) => Number(r.cells[6]));
  assert.ok(high[0] >= high[1]);
});
