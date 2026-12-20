# Requirements - My bookings and saving on the phone (Phase 7)

Wireframe "My bookings". Includes **Replan 1** (saving on the phone; `tech-stack.md` was updated first: "Phase 7: saved on the phone").

## Scope
- **My bookings** = the bookings made in this app on this phone (not the sample bookings of other guests, which only block tables).
- Domain (`src/domain/booking.ts`), with tests:
  - `isUpcoming(booking, now)`: date and time are not in the past.
  - `sortUpcoming` (soonest first) and `sortPast` (latest first).
  - `cancelBooking(bookings, id)` -> new list, status `cancelled`; unknown id or already cancelled: no change.
  - `parseStoredBookings(json)` -> `Booking[]`; `null`, invalid JSON or the wrong shape give `[]` (the app must never crash on bad stored data).
- Store: `allBookings` (sample + mine) decide which tables are free; `myBookings` are shown and **saved** with AsyncStorage under the key `srk.myBookings.v1`
  (loaded when the app starts, saved after every change). `cancelBooking(id)` in the store.
- Screen **My bookings** (replaces the placeholder): two big toggle buttons **Upcoming** / **Past** (Upcoming selected), a card per booking:
  date and time, "N guests - Table X", status chip (Requested / Confirmed / Cancelled), "Pre-order: 3 dishes, 109 000 UZS" or "No pre-order",
  buttons **Details** and **Cancel**.
  - **Details** shows/hides: confirmation number, name, phone, the dishes with quantities, total, and the kitchen start time.
  - **Cancel** asks first on the card ("Cancel this booking?" with **Yes, cancel** and **No, keep it**); then the status becomes **Cancelled**, the table is free again, and the card has no Cancel button.
  - Cancelled and past bookings have no Cancel button.
- Empty list: "No bookings yet." and a big **Book a table** button (Upcoming) / "No past bookings." (Past).

## Out of scope
Changing a booking, notifications, login. Real "requested" workflow (status exists, new bookings are confirmed at once).

## Decisions
- Confirmation of a cancel is **inside the card** (the system `Alert` does not work in the browser, and it is simpler for older guests).
- Cancelled bookings stay in the list (so the guest sees the status), in the tab of their date.
- Sample bookings are created fresh on every start (relative to today); only the guest's own bookings are stored.
