// Business rules of the booking (class diagram: Table.isFree, BookingService.findFreeTable).
import { toMinutes } from './dates';
import type { Booking, RestaurantTable } from './types';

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
