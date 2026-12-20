# Tech stack

## Platform
- **Expo (React Native) + TypeScript** (strict). Runs on a phone in **Expo Go** and in a browser
  (`npx expo start --web`) for quick checks. SDK version = the one created by `create-expo-app`
  (Expo SDK 58, React 19, React Native 0.88).
- Package manager: npm. Node.js LTS.

## Structure
```
src/app/            screens (Expo Router, file based)
src/components/     small reusable UI pieces (Button, Stepper, Chip, ...)
src/domain/         types + pure business functions + unit tests (no React here)
src/data/           sample data: menu, tables, opening hours
src/state/          app state (React Context + useReducer)
src/theme.ts        colours, spacing, font sizes, minimum button height
```

## Decisions
| Topic | Decision | Why |
|---|---|---|
| Navigation | **Expo Router** with a bottom **Tabs** layout (Home, Menu, Bookings). Menu and Bookings are tab folders with their own Stack, so the tab bar stays visible on every screen (wireframes). | Matches the template; tab bar rule from the wireframes. |
| State | **React Context + useReducer** in `src/state/booking-store.tsx`: the saved bookings and the booking in progress (the "draft": slot, contact, pre-order). | Small app; no extra library. |
| Data | **No backend.** Menu, tables and opening times are sample data in `src/data/`. | Out of scope; keeps the lab simple. |
| Storing bookings | Phase 1-6: in memory. **Phase 7: saved on the phone** with `@react-native-async-storage/async-storage` (decided in the replan, see roadmap). | Bookings survive closing the app. |
| Domain model | The class diagram in `docs/uml/`: Customer, Booking, Table, PreOrder, OrderItem, MenuItem, BookingStatus. In code: plain TypeScript types and functions (`isTableFree`, `findFreeTable`, `orderItemSubtotal`, `preOrderTotal`, `kitchenStartTime`). | One-to-one with the UML, easy to test. |
| Testing | **node:test** run through `tsx` for `src/domain/*.test.ts` (`npm test`). Type check with `npm run typecheck`. Screens are checked by hand against `validation.md` and by `npx expo export --platform web`. | Light; no mobile test runner needed. |
| Pictures | No real photos yet: a placeholder (emoji on a coloured box) stands for the crossed "picture" boxes in the wireframes. | Real photos are out of scope. |

## Design rules (apply to every screen)
- **Buttons are at least 56 px high**, tap targets at least 56 x 56; main button 64 px.
- **Body text at least 18 pt**, titles 28-34 pt, prices and totals bold.
- Colours come only from `src/theme.ts`: warm cream background, terracotta primary,
  dark brown text; contrast ratio at least 4.5:1.
- The tab bar (Home / Menu / Bookings) is visible on every screen.
- Money: integer UZS, shown with spaces as thousands separator, e.g. `65 000 UZS`.
- Dates `YYYY-MM-DD`, times `HH:MM` (24 h) as strings in the data.

## Business rules (from the stakeholders)
- A booking keeps a table for **120 minutes**; bookings of the same table must not overlap.
- A table fits the party if `seats >= guests`; the app picks the smallest free table that fits.
- Pre-order total = sum of `quantity x price`. Kitchen start time = booking time minus the
  **longest** `prepMinutes` among the dishes (no dishes: no start time).
- A new booking is `confirmed` immediately (no manual approval in this version); the status
  `requested` exists in the model for later. A guest can cancel a booking: `cancelled`.
