# Mission

## Why the app exists
On Friday and Saturday evenings every table at Silk Road Kitchen is taken and guests wait
about 40 minutes for plov, which takes an hour to cook. The app lets guests **book a table
ahead** and **pre-order their dishes**, so the kitchen can start cooking in time and the food
is ready when the guests arrive.

## Who it is for
- **Guests** of the restaurant in Tashkent, of every age. The manager's parents must be able
  to use it, so: large buttons, big text, few steps, one task per screen.
- Indirectly the **owner** (fewer phone calls, fewer empty tables) and the **kitchen**
  (knows what to cook and when to start).

## What success looks like
- A guest can book a table for 4 on Friday at 19:00 and pre-order 1 plov and 2 salads in
  **under 2 minutes and about 12 taps**, without help (see `docs/wireframes/` user flow).
- If no table is free, the guest is offered other times instead of an error.
- The guest always sees the total in UZS before confirming.
- The kitchen start time is computed correctly: arrival time minus the longest preparation time.

## Out of scope (for now)
Online payment, login / accounts, restaurant-side admin app, push notifications, real photos.

## Principles
1. Simple beats clever: fewer screens, fewer taps.
2. The design in `docs/` and the specs in `specs/` are the source of truth, not the chat.
3. Business rules live in tested plain functions, not inside screens.
