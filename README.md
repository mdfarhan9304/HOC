# HOC Stream

A React Native streaming app built for the House of Edtech advanced UI clone assignment.

The app is primarily inspired by **Disney+ Hotstar** for immersive content discovery, with some **Sofascore-inspired** structure on the detail screen for stats and metadata presentation.

## Tech Stack

- Expo SDK 56
- React Native 0.85
- TypeScript with strict mode
- NativeWind v4
- React Navigation v7
- TanStack Query v5
- Gluestack UI
- expo-image
- react-native-reanimated

## Features

- Home screen with interactive hero banner and horizontal content carousels
- Detail screen with rich media header, metadata, stats, and cast
- Profile screen with account summary, settings, and logout confirmation
- Bottom tab navigation and native stack navigation
- Safe area handling
- Skeleton loading states
- Error and empty states
- Pull-to-refresh on the home feed
- Mock async service layer over local JSON data

## Screens

| Screen | Description |
|---|---|
| Home | Hero banner, discovery feed, trending and category-based rows |
| Detail | Backdrop header, metadata, actions, stats, and cast |
| Profile | Avatar, account summary, preferences, and settings |

## Prerequisites

Before running the project, make sure you have:

- Node.js 20 or newer
- npm 10 or newer
- Expo Go on a physical device, or:
- Xcode for iOS simulator
- Android Studio for Android emulator

## Installation

Clone the repository and install dependencies:

```bash
git clone <your-repository-url>
cd HOC/HOCApp
npm install
```

## Running The App

Start the Expo development server:

```bash
npx expo start
```

Then use one of the following options:

- Press `i` to launch the iOS simulator
- Press `a` to launch the Android emulator
- Scan the QR code with Expo Go on a physical device

You can also run the shortcut scripts:

```bash
npm run ios
npm run android
npm run web
```

## Troubleshooting

If Metro serves stale assets or styles, clear the cache:

```bash
npx expo start -c
```

If images or styling changes do not appear immediately:

- restart the Expo server
- reload the simulator or Expo Go app
- clear Metro cache with the command above

## Project Structure

```text
src/
  components/
    feature/      # Domain-specific UI like hero banner, cards, carousels, stats
    ui/           # Shared UI primitives like badge, skeleton, empty and error state
  constants/      # Centralized UI strings
  data/           # Local JSON mock data
  hooks/          # TanStack Query wrappers and screen-facing data hooks
  navigation/     # Root stack, tabs, and navigation types
  screens/        # Home, Detail, and Profile screens
  services/       # Mock API abstraction and shared types
  theme/          # Design tokens
```

## Technical Architecture Overview

This app is structured around a clear separation between presentation, navigation, and data access.

- `screens/` contains screen composition and UI flow
- `components/` contains reusable UI and feature-level building blocks
- `hooks/` exposes data to screens through focused query wrappers
- `services/` provides an async mock API layer instead of direct JSON access from UI
- `constants/strings.ts` centralizes user-facing copy

This keeps the screens lean and makes the app easier to evolve if the local mock data is replaced with a real backend later.

## Component Library Choice

I used **Gluestack UI** as the component library.

The reason for choosing it was flexibility. It provides reusable React Native primitives and a provider-based UI layer without forcing a rigid visual style. That made it a good fit for combining:

- custom layout and branding
- NativeWind-based utility styling
- reusable UI elements such as buttons, badges, headings, and avatar-based profile elements

## Design Choices

The visual direction is intentionally media-first.

- The **home screen** emphasizes discovery through an immersive hero section and stacked content rows.
- The **detail screen** is designed as a unified vertical experience instead of separate disconnected sections.
- The **profile screen** is simpler and utility-driven, acting as a contrast to the more visual media screens.

The design language uses a dark streaming-style palette with bright cyan accents to align with the Disney+ Hotstar-inspired reference direction.

## Data Layer

Even though the app uses local JSON files, it does not read them directly inside screens.

Instead, it uses an async mock service layer in `src/services/mockApi.ts` that:

- returns promises
- adds artificial network delay
- exposes separate feed, detail, category, and profile fetchers
- supports simulated error and empty states

This was done to match the assignment requirement and to keep the UI architecture closer to a production app.

## Performance Optimization

The app includes several performance-focused decisions:

- horizontal lists use optimized `FlatList` props such as `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and `getItemLayout`
- repeated components like cards, carousels, headers, and hero sections use `React.memo`
- event handlers passed into child components use `useCallback`
- images use `expo-image` for efficient loading, caching behavior, and smoother transitions
- TanStack Query manages async data state and caching cleanly across screens

## UI State Handling

The app includes the required state-completeness work:

- skeleton loaders for loading states
- dedicated empty state UI
- dedicated error state UI with retry actions

These states are implemented as reusable components instead of being duplicated per screen.

## Assignment Mapping

This project covers the following core assignment requirements:

- Expo managed workflow
- TypeScript strict mode
- NativeWind styling
- React Navigation with native stack and bottom tabs
- Gluestack UI component library usage
- Home, Detail, and Profile screens
- Safe area management
- Mock API/service abstraction
- Skeleton, error, and empty states
- Performance-conscious list and image handling

## Submission Artifacts

- README: this file
- Android APK build: [Download APK](https://expo.dev/accounts/farhanmuzaffar/projects/HOCApp/builds/fec8487b-1d3b-40bd-b770-65d8fdd06ca2)

## Suggested Build Commands

For final delivery, these are the expected commands to use once release credentials and deployment setup are ready:

```bash
eas update
eas build --platform android --profile preview
```

## Notes

- The logout flow currently uses a confirmation alert but does not connect to a real authentication backend.
- The app uses mock data for assignment purposes, so content interactions are presentation-focused rather than fully transactional.
