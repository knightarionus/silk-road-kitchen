# Plan - Booking confirmed (Phase 6)

1. **Tests first:** `nextConfirmationNumber` (empty -> SRK-1001, after SRK-1001 -> SRK-1002, ignores seed numbers below 1000),
   `createBooking` (status confirmed, pre-order present / absent, number, throws TABLE_TAKEN for a busy table, does not mutate the list).
2. **Domain:** implement both in `booking.ts`.
3. **Seed:** change seed numbers to `SRK-00NN`.
4. **Store:** `lastBookingId`, `bookings/add`, `confirmBooking`.
5. **Screens:** Confirm button on Pre-order; `bookings/confirmed.tsx`.
6. **Check:** tests, typecheck, export; walk the lab scenario to the confirmation screen.
