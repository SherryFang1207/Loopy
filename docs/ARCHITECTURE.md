# Looply — Architecture & Design Notes

> This is my personal "how & why" doc. The README is the short public intro
> (what the app is + how to run it). Deeper design thinking lives **here** so the
> README stays clean. When I make a design decision, I jot it down at the bottom.

## Folder structure

```
src/
├── app/          SCREENS ONLY — every file here becomes a route/URL (file-based routing)
│   ├── _layout.tsx   the Tabs navigator (the bottom tab bar)
│   ├── index.tsx     Home tab        -> "/"
│   └── profile.tsx   Profile tab     -> "/profile"
│
├── components/   Reusable UI pieces (Button, Card, ...) used across screens
├── constants/    Fixed values that don't change (colors, spacing, font sizes)
├── hooks/        Custom React hooks — reusable logic with state (names start with "use")
├── utils/        Plain helper functions (no React, just input -> output)
├── lib/          Talking to the outside world (API calls, storage, SDKs)
└── types/        Shared TypeScript types (optional while writing JS)
```

### The golden rule

**`src/app/` is for screens only.** Anything in there becomes a navigable route.
Keep buttons, helpers, hooks, etc. *outside* `app/` so Expo Router doesn't turn
them into screens.

### Where does new code go?

| It's a... | Put it in | Quick test |
| --- | --- | --- |
| Whole screen the user navigates to | `app/` | "Is it a full page?" |
| Visual piece reused on many screens | `components/` | "Do I use it more than once?" |
| Logic with React state | `hooks/` | "Does it start with `use`?" |
| Pure helper function | `utils/` | "No React, just in -> out?" |
| Value that never changes | `constants/` | "Color, size, config string?" |
| Network / storage call | `lib/` | "Does it reach outside the app?" |
| Shared data shape | `types/` | "A TS type reused in many files?" |

> Don't create a folder until you actually have something to put in it.

## Navigation (Expo Router)

- Files in `src/app/` = routes. `index.tsx` is the default screen of its folder.
- `_layout.tsx` decides *how* you move between screens (`<Tabs>` here; could be `<Stack>`).
- `name` in `<Tabs.Screen name="profile" />` must match the file `profile.tsx`.
- To add a tab: create `app/<name>.tsx`, then add `<Tabs.Screen name="<name>" />`.

## Imports

The `@/` alias points at `src/` (set in `tsconfig.json`), so use:

```js
import Button from '@/components/Button';
import { colors } from '@/constants/colors';
```

…instead of fragile `../../../` paths.

## TypeScript stance

This project allows plain **JavaScript** — `strict` is off and `.js`/`.jsx` files
are allowed. Write JS now; sprinkle in TS types as I get comfortable. To tighten
things later, set `"strict": true` in `tsconfig.json`.

## Design decisions (add as I go)

- **2026-06-04** — Started from a clean Expo Router slate; deleted the template UI.
- **2026-06-04** — Chose **Tabs** over Stack for simple practice (no nested layers).
- **2026-06-04** — Adopted the `src/` folder structure above.
- **2026-06-04** — Kept TypeScript non-strict so I can follow a JS tutorial.
