# Koine Trainer

A cross-platform phone app foundation for learning Koine Greek, built with Expo and React Native. Android is the first target; the same project is configured to support iOS as it develops.

## Requirements

- Node.js 22.13 or newer (Expo SDK 58 requirement)
- npm
- Android Studio and an Android emulator, or Expo Go on an Android phone

## Get started

1. Install dependencies with npm install.
2. Start Android with npm run android.

To start the development server without opening a device, run npm start. Press a in the Expo terminal to launch an Android emulator, or scan the QR code with Expo Go on a device on the same network.

## Project structure

- App.tsx — app shell and initial study dashboard
- app.json — app identity and native platform settings
- package.json — Expo, React Native, and TypeScript dependencies and scripts

The dashboard currently includes a daily practice progress card, an interactive vocabulary reveal, a lesson entry point, and bottom navigation placeholders. App content and persistence are starter examples and can be replaced as the learning flows take shape.
