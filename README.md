# Looply

A React Native app built with [Expo](https://expo.dev) and [Expo Router](https://docs.expo.dev/router/introduction).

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

This project uses [file-based routing](https://docs.expo.dev/router/introduction). Screens live in the `src/app` directory:

- `src/app/_layout.tsx` — the root layout that wraps every screen.
- `src/app/index.tsx` — the home screen (the first screen you see).

Add a new screen by creating a new file in `src/app`. For example, `src/app/about.tsx` becomes the `/about` route.

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction)
