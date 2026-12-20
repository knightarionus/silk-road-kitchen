# Plan - Menu list (Phase 2)

1. **Domain.** `src/domain/types.ts` with `MenuCategory` and `MenuItem`;
   `src/domain/format.ts` with `formatUzs`; `src/domain/format.test.ts`.
2. **Data.** `src/data/menu.ts`: `MENU_ITEMS` array, `MENU_CATEGORIES = ['All','Mains','Salads','Drinks']`.
3. **Components.** `src/components/chip.tsx` (selected = tinted background + thick border);
   `src/components/dish-row.tsx` (picture, name, price, minutes).
4. **Routes.** Move `menu.tsx` to `src/app/(tabs)/menu/index.tsx` and add `menu/_layout.tsx` (Stack, no header).
5. **Check.** `npm test`, typecheck, web export, click through the chips.
