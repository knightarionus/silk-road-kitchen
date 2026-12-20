# Validation - Booking confirmed (Phase 6)

- [ ] `npm test` passes, including: first confirmation number is `SRK-1001`, next is `SRK-1002`; booking with dishes has a pre-order with the same items, booking without dishes has **no** pre-order; status is `confirmed`; a table that is busy at that time throws `TABLE_TAKEN`.
- [ ] `npm run typecheck` and `npx expo export --platform web` succeed.
- [ ] Lab scenario (Friday 19:00, 4 guests, 1 plov + 2 achichuk salad, Confirm booking) shows: **Confirmation No. SRK-1001**, "Fri, 25 Dec - 19:00", "4 guests - Table 3", the two dishes, **Total 109 000 UZS**, and "The kitchen starts cooking at 18:00 ...".
- [ ] Confirming without any dish works; the screen shows no dishes, no total and no kitchen sentence.
- [ ] After confirming, the booking in progress is empty: the Menu shows no "View pre-order" bar; Book a table starts with the default date/time/guests and empty name/phone.
- [ ] The Back button / tab press does not lead back to the Pre-order of the confirmed booking.
- [ ] Booking the same table again for the same time is impossible: after confirming Friday 19:00 for 4 guests twice, the second booking gets another table (Table 4).
- [ ] "My bookings" opens the Bookings tab; "Back to Home" opens Home.
- [ ] Buttons at least 56 px high (main buttons 64 px); text at least 18 pt.
