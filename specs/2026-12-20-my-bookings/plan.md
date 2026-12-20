# Plan - My bookings and saving on the phone (Phase 7)

1. **Replan first:** `tech-stack.md` says bookings are saved with AsyncStorage from Phase 7 (done, see roadmap "Replan 1").
2. **Tests first** for `isUpcoming`, sorting, `cancelBooking`, `parseStoredBookings`.
3. **Domain** functions in `booking.ts`.
4. **Store:** split `seed` and `mine`; `bookings` = both; load/save `mine` with AsyncStorage (`src/state/storage.ts` wraps it); `cancelBooking`.
5. **Screen:** `bookings/index.tsx` with the tabs, cards, details, cancel confirmation, empty state.
6. **Check:** tests, typecheck, export. In the browser: book, reload the page -> the booking is still there; cancel -> Friday 19:00 table is free again.
