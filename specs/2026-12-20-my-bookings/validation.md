# Validation - My bookings and saving on the phone (Phase 7)

- [ ] `npm test` passes: `isUpcoming` (future / past / same day later time), sorting, `cancelBooking` (changes only the right booking, no change for unknown id), `parseStoredBookings` (`null`, `"{"`, `"[]"`, `"{\"a\":1}"` all give `[]`; a valid list round-trips).
- [ ] `npm run typecheck` and `npx expo export --platform web` succeed.
- [ ] After the lab scenario, **My bookings** shows one card: "Fri, 25 Dec - 19:00", "4 guests - Table 3", chip "Confirmed", "Pre-order: 3 dishes, 109 000 UZS", buttons Details and Cancel. The sample bookings of other guests are **not** shown.
- [ ] Details shows SRK-1001, the name and phone, "1 x Plov", "2 x Achichuk salad", the total and "Kitchen starts cooking at 18:00"; pressing it again hides them.
- [ ] Cancel -> "Cancel this booking?"; "No, keep it" keeps it confirmed; "Yes, cancel" shows the chip "Cancelled" and removes the Cancel button.
- [ ] After cancelling, booking Friday 19:00 for 4 guests again gives **Table 3** again (the table is free).
- [ ] **Saving:** reload the app / browser page: the booking (and its status) is still there. With broken stored data the app still starts (empty list).
- [ ] With no bookings: "No bookings yet." and a big "Book a table" button that opens Book a table.
- [ ] "Past" shows "No past bookings." when empty; toggle buttons are at least 56 px high.
