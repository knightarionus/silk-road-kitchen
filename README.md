# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Scope, sample data and how to run (added by the project team)

The stakeholder input above is the original brief. The scope, decisions and demo script are below.

## Sample data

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

## Chef Malika: pre-order at least 2 hours before the booking
Guests can only book from **tomorrow**, so a pre-order is always made more than 2 hours before the
table time. The pre-order screen shows the **kitchen start time** (booking time minus the longest
dish) so the chef sees when to start cooking.
