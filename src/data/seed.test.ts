import assert from 'node:assert/strict';
import { test } from 'node:test';

import { findFreeTable, suggestOtherTimes } from '../domain/booking';
import { weekday } from '../domain/dates';
import { TABLES, TIME_SLOTS, bookableDates } from './restaurant';
import { seedBookings } from './seed';

const TODAY = '2026-12-20'; // a Sunday
const bookings = seedBookings(TODAY);
const friday = bookableDates(TODAY).find((d) => weekday(d) === 5)!;
const saturday = bookableDates(TODAY).find((d) => weekday(d) === 6)!;

test('bookable dates: tomorrow + 13 more days', () => {
  const dates = bookableDates(TODAY);
  assert.equal(dates.length, 14);
  assert.equal(dates[0], '2026-12-21');
});

test('Friday 19:00: a table for 4 is free (a 4-seat table)', () => {
  const t = findFreeTable(TABLES, bookings, friday, '19:00', 4);
  assert.equal(t?.seats, 4);
});

test('Saturday 19:00 is full for every party size; 20:00 and 17:00 are suggested (nearest first)', () => {
  for (const guests of [1, 2, 4, 6, 8]) assert.equal(findFreeTable(TABLES, bookings, saturday, '19:00', guests), undefined);
  assert.deepEqual(suggestOtherTimes(TABLES, bookings, saturday, '19:00', 4, TIME_SLOTS), ['20:00', '17:00']);
});
