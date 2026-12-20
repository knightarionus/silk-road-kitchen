# Requirements - Menu list (Phase 2)

## Scope
- Domain type `MenuItem` (class diagram): `id`, `name`, `category`, `priceUzs` (integer), `prepMinutes`,
  plus `description` and `emoji` for the screen.
- Sample menu data: 9 dishes in categories **Mains**, **Salads**, **Drinks** (prices in README).
- Menu screen (wireframe "Menu"): title, category chips **All / Mains / Salads / Drinks**
  (All selected at start, selected chip visibly marked), list of dishes with picture placeholder,
  name, price and cooking time.
- Helper `formatUzs(65000) -> "65 000 UZS"` with a unit test.
- The Menu tab becomes a folder with its own Stack (`src/app/(tabs)/menu/`), so Dish details can be
  added in Phase 4 with the tab bar still visible.

## Out of scope
Dish details, adding to the pre-order, the "View pre-order" bar (Phase 4/5). Rows are not yet tappable.

## Decisions
- Samsa goes to the **Mains** chip (the wireframe has no "Snacks" chip).
- Chips are 56 px high like buttons (rule from `tech-stack.md`).
- Prices are made-up sample data (README says: confirm with the owner).
