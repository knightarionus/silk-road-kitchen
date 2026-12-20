// Business rules of the booking (class diagram: Table.isFree, BookingService.findFreeTable).
import { toMinutes } from './dates';
import type { Booking, Customer, OrderItem, RestaurantTable } from './types';

/** A booking keeps its table for this long (tech-stack.md). */
export const BOOKING_DURATION_MINUTES = 120;

/** Table.isFree(date, time): no other active booking of this table overlaps the wanted time. */
export function isTableFree(table: RestaurantTable, bookings: Booking[], date: string, time: string): boolean {
  const wanted = toMinutes(time);
  return !bookings.some(
    (b) =>
      b.tableNumber === table.number &&
      b.date === date &&
      b.status !== 'cancelled' &&
      Math.abs(toMinutes(b.time) - wanted) < BOOKING_DURATION_MINUTES,
  );
}

/** BookingService.findFreeTable: the smallest free table that fits the party, or undefined. */
export function findFreeTable(
  tables: RestaurantTable[],
  bookings: Booking[],
  date: string,
  time: string,
  guests: number,
): RestaurantTable | undefined {
  return tables
    .filter((t) => t.seats >= guests && isTableFree(t, bookings, date, time))
    .sort((a, b) => a.seats - b.seats || a.number - b.number)[0];
}

/** Other time slots of the same day that have a free table; nearest to the wanted time first. */
export function suggestOtherTimes(
  tables: RestaurantTable[],
  bookings: Booking[],
  date: string,
  time: string,
  guests: number,
  slots: readonly string[],
  max = 3,
): string[] {
  const wanted = toMinutes(time);
  return slots
    .filter((s) => s !== time && findFreeTable(tables, bookings, date, s, guests))
    .sort((a, b) => Math.abs(toMinutes(a) - wanted) - Math.abs(toMinutes(b) - wanted) || toMinutes(a) - toMinutes(b))
    .slice(0, max);
}

/** Confirmation numbers are SRK-NNNN. The first real booking gets SRK-1001. */
export function nextConfirmationNumber(bookings: Booking[]): string {
  const used = bookings.map((b) => Number(b.number.replace('SRK-', ''))).filter((n) => Number.isFinite(n));
  return `SRK-${Math.max(1000, ...used) + 1}`;
}

export type NewBooking = {
  customer: Customer;
  table: RestaurantTable;
  date: string;
  time: string;
  guests: number;
  items: OrderItem[];
};

/**
 * BookingService.createBooking: a confirmed booking, with a pre-order only when there are dishes.
 * Throws 'TABLE_TAKEN' when the table is no longer free (never double-book a table).
 */
export function createBooking(input: NewBooking, bookings: Booking[], now: Date = new Date()): Booking {
  if (!isTableFree(input.table, bookings, input.date, input.time)) throw new Error('TABLE_TAKEN');
  const number = nextConfirmationNumber(bookings);
  return {
    id: `bk-${number}`,
    number,
    customer: { name: input.customer.name.trim(), phone: input.customer.phone.trim() },
    tableNumber: input.table.number,
    date: input.date,
    time: input.time,
    guests: input.guests,
    status: 'confirmed',
    preOrder: input.items.length > 0 ? { items: input.items.map((i) => ({ ...i })), createdAt: now.toISOString() } : undefined,
  };
}
