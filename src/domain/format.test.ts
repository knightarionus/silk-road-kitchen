import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatUzs } from './format';

test('formatUzs groups thousands with a space', () => {
  assert.equal(formatUzs(65000), '65 000 UZS');
  assert.equal(formatUzs(8000), '8 000 UZS');
  assert.equal(formatUzs(1250000), '1 250 000 UZS');
});

test('formatUzs handles zero and small numbers', () => {
  assert.equal(formatUzs(0), '0 UZS');
  assert.equal(formatUzs(500), '500 UZS');
});
