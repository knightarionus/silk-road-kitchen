# Plan - Pre-order screen (Phase 5)

1. **Tests first.** Extend `src/domain/preorder.test.ts` for subtotal, total and `kitchenStartTime` (including empty list, only quick dishes, crossing midnight not needed).
2. **Domain.** Implement the three functions.
3. **Store.** `setQuantity(menuItemId, quantity)`.
4. **Screen.** Rewrite `bookings/preorder.tsx` with summary, rows, total, kitchen line.
5. **Check.** `npm test`, typecheck, export; walk Friday 4 guests 19:00 + 1 plov + 2 salads: total must be **109 000 UZS**, kitchen **18:00**.
