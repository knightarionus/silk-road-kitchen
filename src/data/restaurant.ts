import { addDays } from '../domain/dates';
import type { RestaurantTable } from '../domain/types';

// Sample data from the stakeholders (README). Confirm with the owner.
export const TABLES: RestaurantTable[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 4 },
  { number: 6, seats: 6 },
  { number: 7, seats: 6 },
  { number: 8, seats: 8 },
];

export const TIME_SLOTS = ['17:00', '18:00', '18:30', '19:00', '19:30', '20:00'] as const;

export const MAX_GUESTS = Math.max(...TABLES.map((t) => t.seats));
export const MIN_GUESTS = 1;

/** Guests can book from tomorrow up to 14 days ahead. */
export const BOOKABLE_DAYS_AHEAD = 14;

export function bookableDates(today: string): string[] {
  return Array.from({ length: BOOKABLE_DAYS_AHEAD }, (_, i) => addDays(today, i + 1));
}
