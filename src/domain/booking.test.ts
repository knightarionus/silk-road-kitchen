import assert from 'node:assert/strict';
import { test } from 'node:test';

import { findFreeTable, isTableFree, suggestOtherTimes } from './booking';
import type { Booking, RestaurantTable } from './types';

const TABLES: RestaurantTable[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 4 },
  { number: 3, seats: 4 },
  { number: 4, seats: 8 },
];
const SLOTS = ['17:00', '18:00', '18:30', '19:00', '19:30', '20:00'];

function booking(tableNumber: number, time: string, over: Partial<Booking> = {}): Booking {
  return { id: `b${tableNumber}${time}`, number: 'SRK-1', customer: { name: 'A', phone: '123456789' }, tableNumber, date: '2026-12-25', time, guests: 2, status: 'confirmed', ...over };
}

test('a table with no bookings is free', () => {
  assert.equal(isTableFree(TABLES[1], [], '2026-12-25', '19:00'), true);
});

test('a booking blocks its table for less than 120 minutes before and after', () => {
  const b = [booking(2, '19:00')];
  assert.equal(isTableFree(TABLES[1], b, '2026-12-25', '19:00'), false);
  assert.equal(isTableFree(TABLES[1], b, '2026-12-25', '19:30'), false);
  assert.equal(isTableFree(TABLES[1], b, '2026-12-25', '18:00'), false);
  assert.equal(isTableFree(TABLES[1], b, '2026-12-25', '17:00'), true); // exactly 120 min earlier
  assert.equal(isTableFree(TABLES[1], b, '2026-12-25', '21:00'), true);
});

test('bookings of other tables or other dates do not block', () => {
  assert.equal(isTableFree(TABLES[1], [booking(3, '19:00')], '2026-12-25', '19:00'), true);
  assert.equal(isTableFree(TABLES[1], [booking(2, '19:00', { date: '2026-12-26' })], '2026-12-25', '19:00'), true);
});

test('cancelled bookings do not block', () => {
  assert.equal(isTableFree(TABLES[1], [booking(2, '19:00', { status: 'cancelled' })], '2026-12-25', '19:00'), true);
});

test('findFreeTable picks the smallest table that fits', () => {
  assert.equal(findFreeTable(TABLES, [], '2026-12-25', '19:00', 2)?.number, 1);
  assert.equal(findFreeTable(TABLES, [], '2026-12-25', '19:00', 4)?.number, 2);
  assert.equal(findFreeTable(TABLES, [], '2026-12-25', '19:00', 5)?.number, 4);
});

test('findFreeTable skips busy tables, and returns undefined when none fits', () => {
  const b = [booking(2, '19:00')];
  assert.equal(findFreeTable(TABLES, b, '2026-12-25', '19:00', 4)?.number, 3);
  const all = [booking(2, '19:00'), booking(3, '19:00'), booking(4, '19:00')];
  assert.equal(findFreeTable(TABLES, all, '2026-12-25', '19:00', 4), undefined);
  assert.equal(findFreeTable(TABLES, [], '2026-12-25', '19:00', 9), undefined);
});

test('suggestOtherTimes: only free slots, nearest first, never the wanted time', () => {
  // all tables for 4+ are busy around 18:00-19:30, free at 17:00 and 20:00... build that situation:
  const b = [booking(2, '18:00'), booking(3, '19:30'), booking(4, '18:30')];
  const got = suggestOtherTimes(TABLES, b, '2026-12-25', '19:00', 4, SLOTS);
  assert.ok(!got.includes('19:00'));
  assert.deepEqual(got, [...got].sort((x, y) => Math.abs(+x.slice(0, 2) * 60 + +x.slice(3) - 1140) - Math.abs(+y.slice(0, 2) * 60 + +y.slice(3) - 1140) || x.localeCompare(y)));
  for (const s of got) assert.ok(findFreeTable(TABLES, b, '2026-12-25', s, 4));
});

test('suggestOtherTimes returns at most 3 and may be empty', () => {
  assert.equal(suggestOtherTimes(TABLES, [], '2026-12-25', '19:00', 2, SLOTS).length, 3);
  const full = TABLES.flatMap((t) => SLOTS.map((s) => booking(t.number, s)));
  assert.deepEqual(suggestOtherTimes(TABLES, full, '2026-12-25', '19:00', 2, SLOTS), []);
});
