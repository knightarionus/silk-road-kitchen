# Requirements - Home screen (Phase 1)

## Scope
- Remove the Expo template example code.
- Bottom tab bar with three tabs: **Home**, **Menu**, **Bookings** (labels exactly like this).
- Theme file with colours, sizes and the 56 px minimum button height.
- A reusable `Button` component (primary / secondary).
- Home screen as in `docs/wireframes/1-...` (Figure 1 of the lab): title "Silk Road Kitchen", picture
  placeholder, "Open daily 11:00-23:00", a short welcome text, buttons **Book a table** and **View menu**.

## Out of scope
The Menu, Book a table and Bookings screens: the tabs show only a title and "Coming soon" text.
"Book a table" can go to the Bookings tab for now (the real screen comes in Phase 3).

## Decisions
- Tabs: Expo Router `Tabs` in `src/app/(tabs)/_layout.tsx`. Labels >= 18 pt, no icons.
- Colours: cream background `#FFF8EE`, terracotta `#B5451B` primary, dark brown text `#3B2A20`.
- "View menu" -> Menu tab.
- The picture is a placeholder (emoji on a coloured box), see `tech-stack.md`.

## Context
Wireframe: Home. User flow starts here: tap "Book a table".
