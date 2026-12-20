# Requirements - Pre-order screen (Phase 5)

Wireframe "Pre-order". Class diagram: `OrderItem.subtotal()`, `PreOrder.total()`, the kitchen start time.

## Scope
- Domain (`src/domain/preorder.ts`), pure functions with tests:
  - `orderItemSubtotal(item)` = `quantity x menuItem.priceUzs`
  - `preOrderTotal(items)` = sum of the subtotals
  - `kitchenStartTime(bookingTime, items)` = booking time minus the **longest** `prepMinutes` of the dishes; `undefined` if there are no dishes.
    Example: 19:00 with plov (60 min) and salads -> **18:00**.
- Store action `draft/setQuantity` (quantity 0 or less **removes** the dish; maximum 9 per dish).
- Pre-order screen (replaces the Phase 4 stub), top to bottom as in the wireframe:
  booking summary box ("Sat, 26 Dec - 19:00" / "4 guests - Table 3"), "Your dishes" rows
  (name, line `2 x 22 000 = 44 000 UZS`, stepper `-` `n` `+`), button **+ Add more dishes** (-> Menu),
  line **Total  109 000 UZS** (bold), line **Kitchen starts cooking at 18:00**.
- No dishes yet: text "No dishes yet. You can also book without dishes." The total shows `0 UZS`, no kitchen line.
- No booking in progress (nobody found a table): text "No booking in progress." and a button **Book a table**.

## Out of scope
The "Confirm booking" button and saving the booking (Phase 6).

## Decisions
- `-` at quantity 1 removes the dish (no extra "delete" button: fewer controls for older guests).
- Prices are the ones copied into the order item (what the guest saw).
- The kitchen time is shown as text only; sending it to the kitchen is simulated in Phase 6 (confirmation).
