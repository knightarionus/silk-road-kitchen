# Plan - Final check (Phase 8)

1. Run `npm test`, `npm run typecheck`, `npx expo export --platform web`.
2. Search the code for sizes below the rules: `grep -rn "fontSize: 1[0-7]\b" src` and `minHeight: [1-4][0-9]\b` must find nothing.
3. Walk both scenarios in the browser (automated click-through) and on the phone in Expo Go.
4. Fix what is found (in the spec **and** the code), update README, tick the roadmap, merge.
