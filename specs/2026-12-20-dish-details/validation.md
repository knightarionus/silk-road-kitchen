# Validation - Dish details and add to pre-order (Phase 4)

- [ ] `npm test` passes: `addToItems` adds a new dish, merges quantities of the same dish, does not change the original array; `preOrderItemCount` sums quantities (empty list = 0).
- [ ] `npm run typecheck` passes; `npx expo export --platform web` succeeds.
- [ ] Tapping a dish row anywhere opens Dish details with the right picture, name, price, category, cooking time and description; the "Menu" tab stays active and visible.
- [ ] The back button returns to the Menu (it is at least 56 px high).
- [ ] Without a found table: Dish details shows "To pre-order, first book a table." and the button "Book a table" (opens Book a table); the Menu shows no "View pre-order" bar.
- [ ] After Friday / 4 guests / 19:00 -> "Choose dishes" -> Plov -> Add to pre-order: the app is back on the Menu and shows "View pre-order (1)".
- [ ] Adding Achichuk salad with quantity 2 changes the bar to "View pre-order (3)"; adding Plov again (quantity 1) makes the Plov line "2 x Plov".
- [ ] The bar opens the list: "1 x Plov" and "2 x Achichuk salad" (stub).
- [ ] Quantity cannot go below 1 or above 9.
