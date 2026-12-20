import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addDays, dateLabel, formatDate, fromMinutes, toMinutes, weekday } from './dates';

test('dateLabel', () => {
  assert.equal(dateLabel('2026-12-25'), 'Fri, 25 Dec');
  assert.equal(dateLabel('2027-01-02'), 'Sat, 2 Jan');
});

test('weekday: 25 Dec 2026 is a Friday (5), 26 Dec a Saturday (6)', () => {
  assert.equal(weekday('2026-12-25'), 5);
  assert.equal(weekday('2026-12-26'), 6);
});

test('addDays crosses month and year', () => {
  assert.equal(addDays('2026-12-30', 3), '2027-01-02');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
});

test('formatDate pads', () => {
  assert.equal(formatDate(new Date(2026, 0, 5)), '2026-01-05');
});

test('toMinutes / fromMinutes', () => {
  assert.equal(toMinutes('19:00'), 1140);
  assert.equal(fromMinutes(1140), '19:00');
  assert.equal(fromMinutes(toMinutes('00:30') - 60), '23:30');
});
