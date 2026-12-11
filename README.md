# MboaChop Web — Unit 2 project

The project students build in RIA 305 Unit 2 (*TypeScript for the Browser*). It
continues the Unit 1 project (the menu of Chez Maman Suzanne as MPA, SPA and SSR)
and adds the typed model of MboaChop Web: catalogue and order types derived by
hand from the binding specs, Zod schemas that check the seed at the boundary, a
typed `fetchJson<T>`, the order status as an exhaustive union, and the basket
with its limits and totals in whole FCFA, tested with Vitest (including
property-style tests written by hand).

```sh
npm ci             # once: installs what package-lock.json pins (zod included)
npm test           # every checkpoint; npm test -- unit2/step07 runs one step
npm run typecheck  # tsc --noEmit: Vitest does not type-check, tsc does
npm run seed       # check public/data against the schemas
npm run dev        # the Unit 1 page, unchanged, at http://localhost:5173/
npm run build      # type-check, then production build in dist/
```

| Folder | What it holds |
|---|---|
| `public/data/` | Unit 1's menu, and `products.json`, `orders.json`, `vendors.json` copied from the course seed |
| `src/model/` | `catalogue.ts`, `orders.ts` (types from the specs), `guards.ts`, `schemas.ts` (Zod), `status.ts` |
| `src/basket/` | `basket.ts` (operations and limits), `totals.ts` (FCFA totals, request body) |
| `src/lib/` | Unit 1's modules, `money.ts` (now refuses non-whole amounts), `fetch-json.ts`, `load-shop.ts` |
| `src/lab/` | Unit 1's event-loop experiments and Unit 2's `recap.ts` |
| `src/checkpoints/unit1/` | Unit 1's checkpoints, moved here unchanged except for their import paths |
| `src/checkpoints/unit2/` | one test file per Unit 2 step, and the helpers `data.ts`, `seed.ts`, `fake-fetch.ts`, `property.ts` |
| `scripts/` | `ssr.ts` (Unit 1), `check-seed.ts` (`npm run seed`) |
| `steps/` | `manifest.json` (which step adds which file; `00` is what Unit 1 left) and `00/`, the Unit 1 versions of the four files Unit 2 changes |
| `exercises/exNN/` | lecturer copy: the solution of each "Try it" exercise and its acceptance test, as files to copy over the project |
| `pitfalls/` | the wrong versions quoted in the pitfall boxes and the debugging corner |

Copied from Unit 1 (final state): everything except its `steps/`, `exercises/`
and `pitfalls/`; its checkpoints moved from `src/checkpoints/` to
`src/checkpoints/unit1/`. Changed: `package.json` and the lock file (zod, the
`seed` script, version 0.2.0), `src/lib/money.ts` (`isFcfa`, `RangeError`).
