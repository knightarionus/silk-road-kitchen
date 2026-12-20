# Validation - Home screen (Phase 1)

The phase can be merged when all of this is true:

- [ ] `npm run typecheck` passes; `npx expo export --platform web` succeeds.
- [ ] No Expo template example code is left (no "Welcome to Expo", no `explore` screen, no `src/components/animated-icon*`).
- [ ] The tab bar shows **Home**, **Menu**, **Bookings**, and the active tab is visibly marked; it stays visible.
- [ ] Home shows: "Silk Road Kitchen", a picture box, "Open daily 11:00-23:00", two buttons "Book a table" and "View menu", in this order.
- [ ] Both buttons are at least 56 px high and their text is at least 18 pt (check `src/theme.ts` and the component).
- [ ] "View menu" opens the Menu tab; "Book a table" opens the Bookings tab (placeholder for now).
- [ ] No colour or size number is hard-coded inside the screens (they use `src/theme.ts`).
