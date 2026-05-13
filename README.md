# Premium Notes App UI

A simple, clean, and ultra-modern Notes App UI built with **React Native** and **Expo**. This project focuses on high-end UI/UX, responsive design, and seamless theme handling.

## ✨ Features

- **The Vault (Notes Listing)**: A modern 2-column grid layout with beautiful "Bento Box" style cards.
- **Journal Editor**: A premium note-taking experience with an overlapping "sheet" design and immersive header.
- **Dynamic Search**: Real-time filtering of notes with a minimal, integrated search bar.
- **Intelligent Theme System**:
  - Automatic dark/light mode detection using `useColorScheme()`.
  - Custom **"Squircle" Theme Toggle** for manual overrides.
  - Sophisticated **Slate & Amber** palette (No blue or violet used).
- **Responsive Layout**: Fully adaptive UI for all screen sizes using `useWindowDimensions()`.
- **Keyboard Optimization**: Smooth handling of inputs using `KeyboardAvoidingView`.

## 🛠️ Tech Stack & Core Components

- **Framework**: [Expo](https://expo.dev/) with [Expo Router](https://docs.expo.dev/router/introduction/)
- **Language**: TypeScript
- **Icons**: [Expo Symbols](https://docs.expo.dev/versions/latest/sdk/symbols/) (SF Symbols)
- **Styling**: `StyleSheet.create()`, `StyleSheet.compose()`, and `StyleSheet.flatten()`
- **Core Components**:
  - `FlatList` (Optimized grid rendering)
  - `TextInput` (Multi-line and filtered inputs)
  - `Pressable` (Custom interactions and scale effects)
  - `ImageBackground` (Premium header visuals)
  - `KeyboardAvoidingView` (Safe editor experience)

## 🪝 Hooks Used

- `useColorScheme()`: For automatic theme adaptation.
- `useWindowDimensions()`: For responsive grid and header sizing.
- `useState()` & `useMemo()`: For efficient state management and search filtering.

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/PunyanshSingla/notes-app-ui.git
   cd notes-app-ui
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start the development server**:
   ```bash
   pnpm run start
   ```

4. **Open on Web/Mobile**:
   - Press `w` for Web.
   - Use the Expo Go app on your phone to scan the QR code.

## 🎨 UI Enhancements & Philosophy

- **Minimalism**: Stripping away unnecessary borders and shadows to focus on negative space and typography.
- **Squircle Geometry**: Using super-ellipses for buttons and cards to create a more organic, premium feel.
- **Glassmorphism**: Subtle frosted-glass effects on headers and buttons.
- **Color Contrast**: A carefully curated Slate Gray and Amber palette to ensure high accessibility and a modern tech aesthetic.

---

*Built with ❤️ as part of a React Native UI exploration.*
