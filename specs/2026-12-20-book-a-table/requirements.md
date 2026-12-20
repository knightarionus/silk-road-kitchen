# Requirements - Book a table (Phase 3)

Covers steps 1-3 of the sequence diagram (`chooseSlot`, `findFreeTable`, `isFree`, show result) and
the "Book a table" wireframe + the decision "Is a table free?" of the user flow.

## Scope
- Domain types: `Customer`, `RestaurantTable`, `Booking`, `BookingStatus`, `PreOrder`, `OrderItem`
  (class diagram; `PreOrder`/`OrderItem` are only declared now, used from Phase 4).
- Rules (`src/domain/booking.ts`), pure functions with unit tests:
  - `isTableFree(table, bookings, date, time)`: false if a **non-cancelled** booking of this table on this date
    starts less than 120 minutes before or after `time`.
  - `findFreeTable(tables, bookings, date, time, guests)`: the free table with `seats >= guests` that has the
    fewest seats (ties: lowest number); `undefined` if none.
  - `suggestOtherTimes(...)`: other time slots of the same day with a free table, nearest to the wanted time first, at most 3.
- Sample data: 8 tables (seats 2,2,4,4,4,6,6,8); time slots 17:00, 18:00, 18:30, 19:00, 19:30, 20:00;
  seeded bookings: **Friday 19:00** busy but a 4-seat table stays free; **Saturday 19:00 completely full**
  (tables 1-4 booked at 18:00, tables 5-8 at 19:30) so suggestions are **20:00 and 17:00**, nearest first (Replan 2).
- Store: React Context holding `bookings` (seeded) and the booking in progress (`draft`).
- Book a table screen (wireframe): Date `<` `>`, Time chips (3 per row), Guests `-` `+` (1-8),
  name and phone fields, a result box, and the button **Find a table**.
  - Table free: green-tick text "A table for N is free at HH:MM (Table X)" and the button becomes **Choose dishes** (-> Menu tab).
  - No table: "Sorry, no table for N at HH:MM." + chips with suggested times; tapping a chip selects that time and clears the result.
  - Name required, phone at least 9 digits: otherwise a red message under the field, no search.
  - Changing date, time or guests clears the result.
- Home "Book a table" now opens this screen; the Bookings tab becomes a Stack (index = My bookings placeholder, `new` = Book a table).

## Out of scope
Pre-order, confirming/saving the booking (Phase 6), past dates. Dates offered: **tomorrow up to 14 days ahead**.

## Decisions
- A booking keeps a table for 120 minutes (from `tech-stack.md`).
- Guests: 1-8 (the biggest table has 8 seats). Default: tomorrow, 19:00, 2 guests.
- Dates are strings `YYYY-MM-DD`, times `HH:MM`; labels like `Fri, 25 Dec` are built without `Intl`, so they are identical on every device.
