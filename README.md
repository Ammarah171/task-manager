# Task Manager — Mobile (React Native + Expo)

The mobile version of the Task Manager app. Connects to the same Express backend as the web app.

## Tech
- **React Native** (0.74) via **Expo** (SDK 51)
- **Expo Router** for file-based navigation
- Same backend API — no backend changes needed

## Prerequisites
- Node.js 18+
- Expo Go app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

## Setup

```bash
npm install
cp .env.example .env   # edit EXPO_PUBLIC_API_URL if needed
npm start
```

Expo will print a QR code. Scan it with:
- **iPhone:** the built-in Camera app
- **Android:** the Expo Go app directly

The app opens on your phone instantly. It hot-reloads on save.

## Connecting to the backend

The app defaults to the production backend at Render. To test against your **local** backend instead:

1. Start the backend: `cd ../backend && npm start`
2. Find your computer's LAN IP (`ipconfig` on Windows, `ifconfig` on Mac/Linux — e.g. `192.168.1.42`)
3. In `.env`, set:
   ```
   EXPO_PUBLIC_API_URL=http://192.168.1.42:4000/api
   ```
   > Don't use `localhost` — your phone can't reach your computer's localhost.

4. Restart Expo (`npm start`)

## Features
- Add tasks via a slide-up modal with tap-to-select status chips
- Filter tasks by status using the tab bar (All / To Do / In Progress / Done)
- Tap the status badge on a card to cycle through statuses
- Swipe-to-delete with a confirmation alert
- Pull-to-refresh
- Error state with retry button

## Building for app stores (optional)

Use [EAS Build](https://docs.expo.dev/build/introduction/) (Expo's cloud build service):

```bash
npm install -g eas-cli
eas login
eas build --platform android   # or ios
```

This produces an `.apk`/`.aab` (Android) or `.ipa` (iOS) you can submit to app stores.
iOS builds require an Apple Developer account ($99/yr).

## Project structure

```
task-manager-mobile/
├── app/
│   ├── _layout.jsx     Root layout (SafeAreaProvider)
│   └── index.jsx       Home screen
├── src/
│   ├── api.js          Fetch calls to the backend (reused from web)
│   ├── theme.js        Colors, spacing, radius constants
│   └── components/
│       ├── AddTaskModal.jsx
│       ├── FilterTabs.jsx
│       └── TaskCard.jsx
├── app.config.js
└── .env.example
```
