import assert from 'node:assert/strict';
import { test } from 'node:test';

import { MENU_ITEMS } from '../data/menu';
import { cancelBooking, createBooking, findFreeTable, isTableFree, isUpcoming, nextConfirmationNumber, parseStoredBookings, sortPast, sortUpcoming, suggestOtherTimes } from './booking';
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

const input = (over: object = {}) => ({ customer: { name: ' Aziz ', phone: '998901234567' }, table: TABLES[1], date: '2026-12-25', time: '19:00', guests: 4, items: [], ...over });

test('nextConfirmationNumber starts at SRK-1001 and counts up', () => {
  assert.equal(nextConfirmationNumber([]), 'SRK-1001');
  assert.equal(nextConfirmationNumber([booking(1, '17:00', { number: 'SRK-0007' })]), 'SRK-1001');
  assert.equal(nextConfirmationNumber([booking(1, '17:00', { number: 'SRK-1001' })]), 'SRK-1002');
});

test('createBooking: confirmed booking without dishes has no pre-order', () => {
  const b = createBooking(input(), []);
  assert.equal(b.status, 'confirmed');
  assert.equal(b.number, 'SRK-1001');
  assert.equal(b.tableNumber, 2);
  assert.equal(b.customer.name, 'Aziz');
  assert.equal(b.preOrder, undefined);
});

test('createBooking: with dishes it has a pre-order with the same items', () => {
  const plov = MENU_ITEMS.find((m) => m.id === 'plov')!;
  const items = [{ menuItem: plov, quantity: 1 }];
  const b = createBooking(input({ items }), [], new Date('2026-12-20T10:00:00Z'));
  assert.deepEqual(b.preOrder?.items, items);
  assert.equal(b.preOrder?.createdAt, '2026-12-20T10:00:00.000Z');
});

test('createBooking throws TABLE_TAKEN for a busy table and does not change the list', () => {
  const existing = [booking(2, '19:30')];
  assert.throws(() => createBooking(input(), existing), /TABLE_TAKEN/);
  assert.equal(existing.length, 1);
});

test('isUpcoming compares date and time with now', () => {
  const b = booking(1, '19:00');
  assert.equal(isUpcoming(b, new Date(2026, 11, 24, 12, 0)), true);
  assert.equal(isUpcoming(b, new Date(2026, 11, 25, 18, 59)), true);
  assert.equal(isUpcoming(b, new Date(2026, 11, 25, 19, 1)), false);
  assert.equal(isUpcoming(b, new Date(2026, 11, 26, 9, 0)), false);
});

test('sortUpcoming: soonest first; sortPast: latest first; originals unchanged', () => {
  const a = booking(1, '19:00', { id: 'a', date: '2026-12-25' });
  const b = booking(1, '18:00', { id: 'b', date: '2026-12-25' });
  const c = booking(1, '17:00', { id: 'c', date: '2026-12-24' });
  const list = [a, b, c];
  assert.deepEqual(sortUpcoming(list).map((x) => x.id), ['c', 'b', 'a']);
  assert.deepEqual(sortPast(list).map((x) => x.id), ['a', 'b', 'c']);
  assert.deepEqual(list.map((x) => x.id), ['a', 'b', 'c']);
});

test('cancelBooking changes only the right booking', () => {
  const list = [booking(1, '19:00', { id: 'a' }), booking(2, '19:00', { id: 'b' })];
  const out = cancelBooking(list, 'b');
  assert.deepEqual(out.map((x) => x.status), ['confirmed', 'cancelled']);
  assert.equal(list[1].status, 'confirmed');
  assert.deepEqual(cancelBooking(list, 'nope'), list);
});

test('cancelled bookings free the table again', () => {
  const list = [booking(2, '19:00', { id: 'a' })];
  assert.equal(isTableFree(TABLES[1], list, '2026-12-25', '19:00'), false);
  assert.equal(isTableFree(TABLES[1], cancelBooking(list, 'a'), '2026-12-25', '19:00'), true);
});

test('parseStoredBookings is safe with bad data and round-trips good data', () => {
  assert.deepEqual(parseStoredBookings(null), []);
  assert.deepEqual(parseStoredBookings('{'), []);
  assert.deepEqual(parseStoredBookings('[]'), []);
  assert.deepEqual(parseStoredBookings('{"a":1}'), []);
  assert.deepEqual(parseStoredBookings('[1, null, {"id":"x"}]'), []);
  const good = [booking(2, '19:00', { id: 'a' })];
  assert.deepEqual(parseStoredBookings(JSON.stringify(good)), good);
});
