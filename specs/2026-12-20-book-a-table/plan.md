# Plan - Book a table (Phase 3)

1. **Types.** Extend `src/domain/types.ts` (Customer, RestaurantTable, OrderItem, PreOrder, BookingStatus, Booking).
2. **Dates.** `src/domain/dates.ts` (parse, format, addDays, label, weekday) + tests.
3. **Rules.** `src/domain/booking.ts` (`isTableFree`, `findFreeTable`, `suggestOtherTimes`) + tests, written first.
4. **Data.** `src/data/restaurant.ts` (tables, time slots, `bookableDates`), `src/data/seed.ts` (seeded bookings).
5. **Store.** `src/state/booking-store.tsx` (Context + reducer; `draft` and `bookings`; hook `useBookingStore`), provided in the root layout.
6. **Components.** `stepper.tsx`, `text-field.tsx`.
7. **Routes.** `src/app/(tabs)/bookings/_layout.tsx` (Stack), `index.tsx` (placeholder My bookings), `new.tsx` (Book a table); Home button -> `/bookings/new`.
8. **Check.** `npm test`, typecheck, export; click Friday 19:00 / 4 guests and Saturday 19:00.
