# Instructions for coding agents

This project is built with spec-driven development.

## Before you do anything
- Read `specs/mission.md`, `specs/tech-stack.md` and `specs/roadmap.md`.
- The design is in `docs/`: wireframes in `docs/wireframes/`, the UML class
  diagram and sequence diagram in `docs/uml/`. Follow them.

## Rules
- Work on one roadmap phase at a time, on its own git branch.
- Every feature has a folder `specs/YYYY-MM-DD-feature-name/` with
  `plan.md`, `requirements.md` and `validation.md`. Do not start coding a
  feature before these three files exist and I have approved them.
- Ask me questions before you write or change any spec. Do not guess.
- Do not add a new library that is not listed in `specs/tech-stack.md`
  without asking me first.
- If the code and the spec disagree, tell me. Fix the spec as well as the code.
- Keep the code simple enough for a first-year student to read.

## Expo
- This is an Expo (React Native) app. Check current Expo APIs in the
  documentation for agents: https://docs.expo.dev/llms.txt

## Checks
- `npx tsc --noEmit` must pass before you say a task is done.
- Tell me how to see the change in the app (which screen, which button).

## Code rules
- TypeScript, strict mode, no `any`. Expo Router (file-based routes in `src/app`).
- All sizes and colours come from `src/theme.ts`. Buttons are **at least 56 px high**,
  body text **at least 18 pt**.
- Business logic (availability, totals, kitchen start time) lives in `src/domain/` as plain
  functions with unit tests. Screens only call them.
- Prices are integers in UZS. Dates are `YYYY-MM-DD` strings, times are `HH:MM` strings.
- Before you say a phase is done run: `npm run typecheck`, `npm test`, and
  `npx expo export --platform web` (must succeed).

## Do not
- Add features, libraries or screens that are not in the specs.
- Hard-code colours or sizes inside screens.
- Delete the design photos in `docs/`.
