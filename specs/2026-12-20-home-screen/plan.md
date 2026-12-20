# Plan - Home screen (Phase 1)

1. **Clean the template.** Run `npm run reset-project` (delete, not move). Remove the leftover
   `scripts/reset-project.js` entry from package.json scripts. Add scripts `typecheck`, `test`.
2. **Theme.** Create `src/theme.ts` (colors, spacing, font sizes, `BUTTON_MIN_HEIGHT = 56`).
3. **Components.** `src/components/button.tsx`, `src/components/picture-placeholder.tsx`,
   `src/components/screen.tsx` (scrollable page with padding and cream background).
4. **Tabs.** `src/app/_layout.tsx` (root Stack, hides header) and
   `src/app/(tabs)/_layout.tsx` (Tabs Home / Menu / Bookings, big labels, tab bar height >= 64).
5. **Screens.** `(tabs)/index.tsx` Home; `(tabs)/menu.tsx` and `(tabs)/bookings.tsx` placeholders.
6. **Check.** Type check, web export, look at the Home screen against the wireframe.
