# Validation - Pre-order screen (Phase 5)

- [ ] `npm test` passes: subtotal 2 x 22 000 = 44 000; total of 1 plov + 2 achichuk = **109 000**; total of an empty list = 0; kitchen start for 19:00 with plov (60) = **18:00**; with only achichuk (5) and vitamin (10) = **18:50**; empty list -> `undefined`.
- [ ] `npm run typecheck` and `npx expo export --platform web` succeed.
- [ ] Friday, 4 guests, 19:00, 1 plov + 2 achichuk salad: the screen shows `1 x 65 000 = 65 000`, `2 x 22 000 = 44 000`, **Total 109 000 UZS**, **Kitchen starts cooking at 18:00**, and the summary "Fri, 25 Dec - 19:00" and "4 guests - Table 3".
- [ ] `+` on achichuk -> `3 x 22 000 = 66 000`, total 131 000; `-` back down to 0 removes the line; total updates each time.
- [ ] With no dishes the screen says "No dishes yet. You can also book without dishes." and shows `0 UZS`.
- [ ] Without a booking in progress the screen says "No booking in progress." and offers "Book a table".
- [ ] "+ Add more dishes" opens the Menu (tab bar visible, the bar `View pre-order (n)` shows the right n).
- [ ] Every button is at least 56 px high; text at least 18 pt.
