# Trivial - MVP Mobile App

A React Native + Expo app that helps college students find walking companions and have better conversations.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on iOS simulator:
```bash
npm run ios
```

Or run on Android emulator:
```bash
npm run android
```

## Features

- **Home Tab**: Map-first interface showing nearby walk intents
- **Friends Tab**: List of friends met through walks
- **Trivia Tab**: AI-style connection profile that unlocks after questionnaire
- **Profile Tab**: User profile and settings

## Tech Stack

- React Native + Expo
- TypeScript
- React Navigation (Bottom Tabs + Stack Navigators)
- Zustand (Global State Management)
- react-native-maps (for map view)

## Notes

- All data is stored in local/global state (no backend)
- No authentication or payment logic
- Trivia unlocks after completing the multi-step questionnaire
- Map uses react-native-maps (requires additional setup for iOS/Android)


