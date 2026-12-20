import { addDays, weekday } from '../domain/dates';
import type { Booking } from '../domain/types';
import { BOOKABLE_DAYS_AHEAD } from './restaurant';

function seed(date: string, tableNumber: number, time: string, n: number): Booking {
  return {
    id: `seed-${date}-${tableNumber}-${time}`,
    number: `SRK-${String(9000 + n).padStart(4, '0')}`,
    customer: { name: 'Guest', phone: '998900000000' },
    tableNumber,
    date,
    time,
    guests: 2,
    status: 'confirmed',
  };
}

/**
 * Sample bookings so the busy evenings of the restaurant can be tried (Replan 2):
 * - Friday 19:00: tables 1, 2, 6, 7, 8 are taken, the 4-seat tables 3-5 are free.
 * - Saturday: tables 1-4 booked at 18:00, tables 5-8 at 19:30 -> 19:00 is full;
 *   17:00 and 20:00 are free (suggested: 20:00, then 17:00).
 */
export function seedBookings(today: string): Booking[] {
  const out: Booking[] = [];
  let n = 1;
  for (let i = 1; i <= BOOKABLE_DAYS_AHEAD; i++) {
    const date = addDays(today, i);
    const day = weekday(date);
    if (day === 5) for (const t of [1, 2, 6, 7, 8]) out.push(seed(date, t, '19:00', n++));
    if (day === 6) {
      for (const t of [1, 2, 3, 4]) out.push(seed(date, t, '18:00', n++));
      for (const t of [5, 6, 7, 8]) out.push(seed(date, t, '19:30', n++));
    }
  }
  return out;
}
