# GlobalBite Mobile 🌍🍽️

GlobalBite is a cross-platform mobile app for discovering and ordering food from the world's kitchens — Nigerian jollof, Neapolitan pizza, Tokyo omakase, Mexico City street tacos and more, all in one place.

Built with [Expo](https://expo.dev) (SDK 57), [React Native](https://reactnative.dev) and [expo-router](https://docs.expo.dev/router/introduction/), in TypeScript.

## Features

- **Home** — cuisine categories and featured restaurants, filterable by cuisine
- **Explore** — full-text search across restaurants, cuisines, tags and dishes
- **Restaurant detail** — menu with popular picks and add-to-cart steppers
- **Cart** — items grouped by restaurant, per-restaurant delivery fees, order summary and demo checkout
- **Profile** — account overview and settings menu (mock)
- Light and dark mode throughout, driven by the system color scheme

## Getting started

```bash
npm install
npx expo start
```

Then open the app in:

- [Expo Go](https://expo.dev/go) by scanning the QR code
- an [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/) (`a` in the terminal)
- an [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/) (`i` in the terminal)
- a web browser (`w` in the terminal)

## Project structure

```
src/
  app/                 # expo-router file-based routes
    (tabs)/            # bottom tab screens: Home, Explore, Cart, Profile
    restaurant/[id]    # restaurant detail + menu
  components/          # reusable UI (cards, chips, dish rows, themed primitives)
  constants/theme.ts   # brand colors, fonts, spacing (light + dark)
  context/             # cart state (React context)
  data/                # mock restaurant & cuisine catalogue
  hooks/               # color scheme / theme hooks
```

## Scripts

- `npm start` — start the Expo dev server
- `npm run android` / `npm run ios` / `npm run web` — start on a specific platform
- `npm run lint` — lint with `expo lint`
- `npx tsc --noEmit` — typecheck

## Status

Early development. Data is a local mock catalogue (`src/data/restaurants.ts`); ordering is a demo flow with no backend yet.
