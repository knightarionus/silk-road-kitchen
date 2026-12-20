# Plan - Dish details and add to pre-order (Phase 4)

1. **Domain.** `src/domain/preorder.ts`: `preOrderItemCount`, `addToItems(items, menuItem, quantity)` (pure, merges same dish) + tests.
2. **Store.** `Draft.items: OrderItem[]`; action `draft/addItem`; reset clears items.
3. **Menu.** `DishRow` gets `onPress` -> `router.push('/menu/<id>')`; bottom bar `View pre-order (n)` when `draft.tableNumber` is set.
4. **Dish details screen** `menu/[id].tsx` (back button, stepper, add button / "book a table first").
5. **Stub** `bookings/preorder.tsx`: title and a list "2 x Plov".
6. **Check.** `npm test`, typecheck, export, click through Friday flow -> Menu -> Plov -> Add -> bar -> stub.
