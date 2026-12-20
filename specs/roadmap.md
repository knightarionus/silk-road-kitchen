# Roadmap

Small phases, in order. Each phase = one git branch + one folder `specs/YYYY-MM-DD-feature-name/`
(`plan.md`, `requirements.md`, `validation.md`) + one merge. Follows the user flow and the
sequence diagram in `docs/`. Tick the box when the phase is merged.

## Phase 1 - Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings (tab bar visible everywhere)
- [x] Theme file `src/theme.ts` and a reusable big `Button` (>= 56 px)
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening hours, "Book a table" and "View menu" buttons

## Phase 2 - Menu list
- [x] Domain types and sample menu data (name, category, price in UZS, preparation minutes)
- [x] Menu screen: category chips (All, Mains, Salads, Drinks), list of dishes with picture, name, price
- [x] Price formatting helper `65 000 UZS` with a unit test

## Phase 3 - Book a table
- [x] Domain: `isTableFree`, `findFreeTable`, `suggestOtherTimes` with unit tests (sequence diagram steps 1-3)
- [x] Booking store (Context) holding the booking in progress
- [x] Book a table screen: date < >, time chips, guests - +, name, phone, "Find a table"
- [x] Result box: table free -> button "Choose dishes"; no table -> message and suggested times (alt branch)

## Phase 4 - Dish details and add to pre-order
- [x] Menu rows open Dish details (picture, price, cooking time, description, quantity - +)
- [x] "Add to pre-order" stores the dish in the booking in progress and returns to the Menu
- [x] Menu shows the bar "View pre-order (n)" while a booking is in progress; it opens a **simple Pre-order list** (stub, completed in Phase 5)

## Phase 5 - Pre-order screen
- [ ] Domain: `orderItemSubtotal`, `preOrderTotal`, `kitchenStartTime` with unit tests
- [ ] Pre-order screen: booking summary, dish rows with - +, total in UZS, kitchen start time, "+ Add more dishes"
- [ ] Quantity 0 removes the dish; an empty pre-order is allowed (booking without dishes)

## Phase 6 - Booking confirmed
- [ ] Domain: `createBooking` (status confirmed, confirmation number `SRK-NNNN`)
- [ ] "Confirm booking" creates the booking (and pre-order) and goes to Booking confirmed
- [ ] Booking confirmed screen: big tick, number, summary, buttons "My bookings" and "Back to Home"; the booking in progress is cleared

## Phase 7 - My bookings (and saving on the phone)
- [ ] My bookings screen: Upcoming / Past, booking cards with status chip, pre-order summary, Details and Cancel
- [ ] Cancel asks for confirmation; status becomes `cancelled`; the table is free again
- [ ] **Replan 1:** save bookings on the phone (AsyncStorage), update `tech-stack.md` first
- [ ] Empty state: "No bookings yet" with a big "Book a table" button

## Phase 8 - Final check
- [ ] Walk through the user flow of the lab: Friday 19:00, 4 guests, 1 plov + 2 salads
- [ ] Walk through the "no table free" branch (Saturday 19:00 is full in the sample data)
- [ ] All buttons >= 56 px, text >= 18 pt, README "How to run" correct

## Replan log
- **Replan 3** (Phase 4): the bar "View pre-order" needs a target, so Phase 4 adds a plain list version of the Pre-order screen; Phase 5 turns it into the full screen.
- **Replan 1** (before Phase 7): bookings are saved on the phone, not only in memory.
- **Replan 2** (before Phase 3): sample data makes **Saturday 19:00 fully booked** (suggested times 20:00 and 17:00), so the "no table free" decision of the user flow can be shown.
