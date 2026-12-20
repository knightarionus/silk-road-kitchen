# Validation - Menu list (Phase 2)

- [ ] `npm test` passes, including `formatUzs`: 65000 -> `65 000 UZS`, 8000 -> `8 000 UZS`, 1250000 -> `1 250 000 UZS`, 0 -> `0 UZS`.
- [ ] `npm run typecheck` passes; `npx expo export --platform web` succeeds.
- [ ] Menu shows the title "Menu", four chips in the order All, Mains, Salads, Drinks; "All" is selected at start.
- [ ] "All" shows all 9 dishes; "Salads" shows exactly Achichuk salad and Vitamin salad; "Drinks" shows 2; "Mains" shows 5.
- [ ] Every row shows a picture placeholder, the name, the price like `65 000 UZS` and the cooking time like `60 min`.
- [ ] The tab bar stays visible and "Menu" is the active tab.
- [ ] Chips are at least 56 px high; row text is at least 18 pt.
