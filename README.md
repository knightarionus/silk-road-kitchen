# Silk Road Kitchen - mobile app

> Input from the restaurant's stakeholders. This file is **the source of truth for what the
> restaurant wants**. The coding agent reads it every time. Design photos are in `docs/`,
> the specs (constitution and feature specs) are in `specs/`.

## The restaurant

Silk Road Kitchen is a busy family restaurant in Tashkent. Open daily 11:00-23:00.
On Friday and Saturday evenings every table is taken, and guests wait about 40 minutes for
plov, which takes an hour to cook.

## What the stakeholders said

**Owner**
- "I want guests to book a table in the app instead of calling us."
- "Guests should browse the menu and **pre-order their dishes**, so the food is ready when they arrive."
- "Prices are in UZS (so'm). No online payment for now: guests pay in the restaurant."

**Manager**
- "My parents must be able to use it." -> **large buttons, few steps, big readable text**.
- "A guest must always see what they chose and what it costs before they confirm."

**Kitchen**
- "Send us the pre-order together with the time when we must **start cooking**."
- "Plov needs 60 minutes, salads 5-10. Start time = arrival time minus the longest dish."

## What the app must do (scope)

1. Show the menu (dishes with picture, category, price in UZS, preparation time).
2. Let a guest book a table: date, time, number of guests, name and phone.
3. Check that a table with enough seats is free; if not, suggest another time.
4. Let the guest pre-order dishes with quantities and see the total in UZS.
5. Confirm the booking and show a confirmation number.
6. Show "My bookings" with status (requested / confirmed / cancelled) and let the guest cancel.

Out of scope for now: online payment, user accounts / login, a restaurant-side admin app,
push notifications.

## Data the restaurant gave us (sample - confirm with the owner)

- Tables: 8 tables - numbers 1-8, seats 2, 2, 4, 4, 4, 6, 6, 8.
- A booking keeps a table for 2 hours.
- Booking times offered: 17:00, 18:00, 18:30, 19:00, 19:30, 20:00.
- Sample menu: Plov 65 000, Lagman 48 000, Shashlik 70 000, Manti 40 000 (mains);
  Achichuk salad 22 000, Vitamin salad 20 000 (salads); Samsa 18 000 (also under mains);
  Green tea 8 000, Compote 12 000 (drinks). All prices in UZS.

## Design

- `docs/wireframes/` - wireframes of the screens and the user flow (Lab 13, Section 1).
- `docs/uml/` - class diagram and sequence diagram (Lab 13, Section 2).

## Try it (demo script)

- **Lab scenario:** Home > Book a table > `>` four times to Friday > guests `+` to 4 > name and phone > Find a table
  (Table 3 is free) > Choose dishes > Plov > Add > Achichuk salad > `+` > Add > View pre-order (3)
  > Confirm booking -> `SRK-1001`, total 109 000 UZS, kitchen starts cooking at 18:00.
- **No table free:** same, but choose **Saturday** at 19:00 -> "Sorry, no table ..." with 20:00 and 17:00.
- My bookings shows the booking (Details, Cancel); close and reopen the app: it is still there.
- Menu prices, tables and the "busy" Friday/Saturday bookings are **sample data** (`src/data/`).

## How to run

```bash
npm install
npx expo start      # scan the QR code with Expo Go
npm test            # unit tests of the booking logic
npm run typecheck
```
