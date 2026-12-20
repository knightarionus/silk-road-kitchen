# Validation - Book a table (Phase 3)

- [ ] `npm test`: all domain tests pass (free table, overlap rule 120 min, cancelled bookings ignored, smallest table chosen, no table for 9 guests, suggestions sorted by nearness).
- [ ] `npm run typecheck` passes; `npx expo export --platform web` succeeds.
- [ ] Home -> "Book a table" opens the Book a table screen; the tab bar stays visible.
- [ ] The screen shows Date with `<` `>`, six time chips (19:00 selected at start), Guests with `-` `+`, "Your name", "Phone number" and the button "Find a table", in the order of the wireframe.
- [ ] Friday, 4 guests, 19:00, valid name and phone -> green result "A table for 4 is free at 19:00" and the button changes to "Choose dishes", which opens the Menu tab.
- [ ] Saturday, 19:00 -> "Sorry, no table ..." with suggested times **20:00** and **17:00** (in this order); tapping 20:00 selects it; "Find a table" then finds a table.
- [ ] Empty name or a phone with fewer than 9 digits -> message under the field, no result shown.
- [ ] Changing the date, time or guests hides the old result and the button is "Find a table" again.
- [ ] All buttons, chips and fields are at least 56 px high; text is at least 18 pt.
