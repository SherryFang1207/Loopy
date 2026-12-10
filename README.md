# Looply

A **second-hand marketplace for CMU students** — list what you no longer need,
find what the next cohort does, and keep usable things in the loop instead of
the landfill. Built with React Native, [Expo](https://expo.dev), and
[Expo Router](https://docs.expo.dev/router/introduction) in TypeScript.

## What I built

- File-based routing with a strict separation: `src/app/` holds screens only,
  reusable UI lives in `src/components/`, and API/storage calls are isolated
  in `src/lib/` so screens stay declarative.
- A documented architecture (`docs/ARCHITECTURE.md`) with folder rules I set
  up front, so the codebase stays navigable as features grow.
- Design tokens (colors, spacing) centralized in `src/constants/` for a
  consistent look across screens.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

   From the output, open the app in an [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/), an [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/), or [Expo Go](https://expo.dev/go) on your phone.

## Project structure

This project uses [file-based routing](https://docs.expo.dev/router/introduction). Code lives under `src/`:

- `src/app/` — **screens only**; each file is a route (e.g. `index.tsx` → `/`, `profile.tsx` → `/profile`).
- `src/components/` — reusable UI (Button, Card…).
- `src/constants/` — fixed values (colors, spacing).
- `src/hooks/` — custom React hooks.
- `src/utils/` — plain helper functions.
- `src/lib/` — API / storage calls.
- `src/types/` — shared TypeScript types.

📐 Full folder rules and design notes: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction)
