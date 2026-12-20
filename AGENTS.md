# Rules for the coding agent (Claude Code and Codex both read this file)

You are the builder; the student is the architect. Build **only** what the specs say.

## Always
1. Read `README.md`, then `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`,
   and the design photos in `docs/` before you work.
2. Work on **one roadmap phase at a time**, on its own git branch. Never commit to `main`
   while a phase is in progress. Merge only after `validation.md` is satisfied.
3. Every phase has a folder `specs/YYYY-MM-DD-feature-name/` with `plan.md`,
   `requirements.md` and `validation.md`. If the code and the spec disagree, fix **both**.
4. Ask before writing a spec when something is unclear (group questions by the three spec files).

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
