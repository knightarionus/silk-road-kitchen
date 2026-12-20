# Requirements - Dish details and add to pre-order (Phase 4)

Covers step 4 of the sequence diagram (`addDish`) and the wireframe "Dish details".

## Scope
- Menu rows are now one big button that opens **Dish details** (`src/app/(tabs)/menu/[id].tsx`), inside the Menu stack (tab bar visible, "Menu" tab active).
- Dish details (wireframe): back button "< Menu", title "Dish details", big picture placeholder, name, price,
  chips "category" and "Cooking: N min", description text, **Quantity** stepper (1-9, starts at 1), big button **Add to pre-order**.
- "Add to pre-order" adds the dish with that quantity to the booking in progress (`draft.items`); adding the same dish again increases its quantity.
  Then the app goes **back to the Menu**.
- This only works while a booking is in progress (a table was found in Phase 3). Without it the button is replaced by the
  text "To pre-order, first book a table." and a button **Book a table**.
- Menu shows the bar **View pre-order (n)** (n = number of dishes with quantities summed) at the bottom while a booking is in progress.
  It opens `src/app/(tabs)/bookings/preorder.tsx`, a **plain list** of the chosen dishes with quantities (stub; Phase 5 completes it).
- Domain: `preOrderItemCount(items)` with a unit test.

## Out of scope
Changing quantities in the pre-order, totals, kitchen time (Phase 5).

## Decisions
- Draft items keep a **copy** of the menu item (class diagram: OrderItem -> MenuItem; price stays what the guest saw).
- Quantity per tap is at most 9 so that nobody orders 90 plovs by mistake.
- Unknown dish id in the URL shows "Dish not found" and a back button.
