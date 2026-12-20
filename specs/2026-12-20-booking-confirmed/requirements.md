# Requirements - Booking confirmed (Phase 6)

Covers step 5 of the sequence diagram (`confirm`, `createBooking`, create booking + pre-order, send to kitchen, return the
confirmation number, `showConfirmation`) and the wireframe "Booking confirmed".

## Scope
- Domain (`src/domain/booking.ts`) with tests:
  - `nextConfirmationNumber(bookings)` -> `SRK-NNNN`: one more than the highest number used, starting at **1001**.
  - `createBooking(input, tables, bookings, now)` -> a `Booking` with status **confirmed**, the customer, table, date, time, guests,
    and a `PreOrder` (items + `createdAt`) **only if there is at least one dish**. It throws `TABLE_TAKEN` if the table is no longer free
    (so a booking can never double-book a table).
- Store: `bookings` + `lastBookingId`; action `bookings/add`; `confirmBooking()` creates the booking, stores it, **clears the booking in progress** (draft) and returns it.
- Pre-order screen gets the footer button **Confirm booking** (64 px). It works with and without dishes.
  If the table was taken meanwhile: message "Sorry, this table was just taken. Please choose another time." and the button **Book a table**.
- **Booking confirmed** screen (`bookings/confirmed.tsx`): big tick, "Thank you!", "Confirmation No. SRK-1001",
  a box with date and time, guests and table, the pre-order lines and total (if any), the sentence
  "The kitchen starts cooking at 18:00, so your food is ready when you arrive." (if there are dishes),
  buttons **My bookings** (large) and **Back to Home**.
- "Sends the pre-order to the kitchen" is **simulated**: the booking carries the pre-order and the kitchen start time (no server).

## Out of scope
The My bookings list and cancelling (Phase 7), saving on the phone (Phase 7).

## Decisions
- A new booking is `confirmed` at once (tech-stack: no manual approval).
- After confirming, the screen is **replaced** (back does not return to the pre-order).
- Seed confirmation numbers are `SRK-0001`.. so the first real one is `SRK-1001`.
