# ChattApp — Real-Time Mobile Chat

> A sleek, real-time chat application built with React Native, Expo, and Firebase — featuring instant messaging, secure authentication, and a polished mobile-first UI.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Technologies & Tools](#technologies--tools)
- [Key Features](#key-features)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

**ChattApp** is a cross-platform real-time messaging application that enables users to register, sign in, and exchange messages instantly. Built on **Expo SDK 54** with **Firebase** as the backend, the app leverages Firestore's real-time listeners for zero-delay message delivery and uses Firebase Authentication with persistent sessions so users stay logged in across app restarts.

The app follows a **file-based routing architecture** via Expo Router, implements **protected routes** for authenticated navigation, and delivers a consistent, responsive design across iOS, Android, and Web.

---

## Technologies & Tools

### Core Framework

| Technology       | Version | Role                             |
| :--------------- | :------ | :------------------------------- |
| **React Native** | 0.81.5  | Cross-platform mobile framework  |
| **Expo SDK**     | 54      | Managed workflow & build tooling |
| **Expo Router**  | 6       | File-based routing & navigation  |
| **React**        | 19.1.0  | UI component library             |

### Backend & Services

| Technology                  | Version | Role                                                  |
| :-------------------------- | :------ | :---------------------------------------------------- |
| **Firebase Authentication** | 12.11.0 | Email/password user authentication                    |
| **Cloud Firestore**         | 12.11.0 | Real-time NoSQL database for messages & user profiles |
| **AsyncStorage**            | 2.2.0   | Persistent auth session storage                       |

### UI & Styling

| Technology                              | Version | Role                                                        |
| :-------------------------------------- | :------ | :---------------------------------------------------------- |
| **Expo Image**                          | 3.0.11  | Optimized image rendering with blurhash placeholders        |
| **Expo Linear Gradient**                | 15.0.8  | Gradient backgrounds on headers & screens                   |
| **React Native Reanimated**             | 4.1.1   | Smooth enter/exit animations (FadeIn, FadeInDown, FadeInUp) |
| **React Native Responsive Screen**      | 1.4.2   | Responsive `hp()` / `wp()` dimension scaling                |
| **React Native Popup Menu**             | 0.19.0  | Dropdown menus (profile, logout)                            |
| **Ionicons** (via `@expo/vector-icons`) | 15.1.1  | Icon library throughout the app                             |
| **NativeWind**                          | 4.2.3   | Tailwind CSS integration for React Native                   |

### Developer Tooling

| Technology     | Version | Role                                   |
| :------------- | :------ | :------------------------------------- |
| **TypeScript** | 5.9.2   | Type checking & configuration          |
| **Babel**      | —       | JSX transform with NativeWind preset   |
| **Metro**      | —       | Bundler with NativeWind CSS processing |

---

## Key Features

### Authentication & Security

- **Email/password registration and login** powered by Firebase Authentication
- **Persistent auth sessions** using AsyncStorage — users remain signed in across restarts
- **Protected route guard** that automatically redirects unauthenticated users to sign-in and authenticated users to the home screen

### Real-Time Messaging

- **Instant message delivery** via Firestore `onSnapshot` real-time listeners — no polling, no delays
- **Deterministic room IDs** generated from sorted user ID pairs, ensuring two users always share a single conversation
- **Auto-scroll on keyboard open** for a seamless chat experience
- **Sent/received message styling** — teal bubbles for outgoing messages, white bubbles with subtle shadows for incoming messages, each with timestamps

### User Experience

- **Animated splash screen** with spring-physics FadeIn/FadeInDown/FadeInUp transitions using React Native Reanimated
- **Live chat previews** on the home screen — each conversation shows the latest message, truncated with sender attribution ("You: ...")
- **Blurhash image placeholders** for smooth avatar loading via `expo-image`
- **Gradient header** with teal-to-cyan linear gradient on the home screen
- **Popup profile menu** with logout functionality accessible from the header
- **Responsive layout** using `hp()` and `wp()` percentage-based dimensions for consistent appearance across devices
- **Keyboard-aware views** — dedicated wrappers for both form screens (scroll mode) and chat screens (avoid mode)

### Architecture

- **File-based routing** with Expo Router — clean route structure with layout nesting
- **Context-based state management** — `AuthContext` provides global auth state and methods via React Context + custom `useAuth` hook
- **Centralized design tokens** — colors, shadows, and border radii defined in a theme constants module
- **Modular component architecture** — reusable components for chat items, message bubbles, headers, keyboard handling, and menu items

---

## Project Structure

```
chattApp/
├── app/                          # Routes (Expo Router file-based routing)
│   ├── _layout.jsx               # Root layout — providers (Menu, Auth, Route Guard)
│   ├── index.jsx                 # Splash / start screen with animated branding
│   ├── signin.jsx                # Sign-in form (email + password)
│   ├── signup.jsx                # Sign-up form (email, username, password, profile URL)
│   └── (app)/                    # Authenticated route group
│       ├── _layout.jsx           # Stack navigator with custom HomeHeader
│       ├── home.jsx              # Home screen — lists all users / conversations
│       └── chatRoom.jsx          # Chat room — real-time messaging with a user
│
├── auth/
│   └── UserProtected.jsx         # Route guard — redirects based on auth state
│
├── components/
│   ├── ChatItem.jsx              # Single chat list row (avatar, name, last message, time)
│   ├── ChatList.jsx              # FlatList of ChatItem components
│   ├── ChatRoomHeader.jsx        # Chat room header (back, avatar, name, call icons)
│   ├── CustomKeyboardView.jsx    # Keyboard-aware wrapper (scroll / chat modes)
│   ├── CustomMenuItems.jsx       # Reusable popup menu option component
│   ├── HomeHeader.jsx            # Gradient header with title and profile menu
│   ├── MessageItem.jsx           # Individual message bubble (sent / received)
│   └── MessageList.jsx           # ScrollView rendering all messages
│
├── constants/
│   └── theme.js                  # Design tokens: COLORS, SHADOWS, RADIUS
│
├── contexts/
│   └── authContext.jsx            # AuthContext provider + useAuth hook
│
├── utils/
│   └── common.js                 # Blurhash constant + getRoomId() helper
│
├── assets/
│   ├── fonts/                    # SpaceMono-Regular.ttf
│   └── images/                   # App icons, splash, Lottie animation
│
├── firebaseConfig.js             # Firebase initialization (Auth + Firestore)
├── app.json                      # Expo configuration
├── babel.config.js               # Babel config with NativeWind preset
├── metro.config.js               # Metro bundler with NativeWind CSS support
├── tailwind.config.js            # Tailwind CSS configuration
├── global.css                    # Tailwind directives
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies & scripts
```

---

## Installation & Setup

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** or **yarn**
- **Expo CLI** — installed globally or use `npx expo`
- A **Firebase project** with Authentication (Email/Password) and Cloud Firestore enabled

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/chattApp.git
cd chattApp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Firebase

Open `firebaseConfig.js` and replace the Firebase configuration object with your own project credentials:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 4. Set Up Firestore Collections

Ensure your Firestore database has the following structure:

| Collection                | Document Fields                                                                                           |
| :------------------------ | :-------------------------------------------------------------------------------------------------------- |
| `users`                   | `username` (string), `profileUrl` (string), `userId` (string)                                             |
| `rooms`                   | `roomId` (string), `createdAt` (Timestamp)                                                                |
| `rooms/{roomId}/messages` | `text` (string), `userId` (string), `profileUrl` (string), `senderName` (string), `createdAt` (Timestamp) |

### 5. Start the Development Server

```bash
npx expo start
```

---

## Usage

### Available Scripts

| Command           | Description                       |
| :---------------- | :-------------------------------- |
| `npm start`       | Start the Expo development server |
| `npm run android` | Start on Android emulator/device  |
| `npm run ios`     | Start on iOS simulator/device     |
| `npm run web`     | Start in web browser              |

### App Flow

1. **Launch** — The app opens with an animated splash screen displaying the ChattApp branding
2. **Sign Up** — New users register with email, username, password, and a profile image URL
3. **Sign In** — Returning users log in with email and password
4. **Home Screen** — Displays a list of all registered users with real-time last-message previews
5. **Chat Room** — Tap a user to open a 1-on-1 chat room with instant message delivery
6. **Profile Menu** — Access profile options and logout via the header dropdown menu

---

## Screenshots

> Add screenshots of your app here to showcase the UI.

| Screen           | Preview                     |
| :--------------- | :-------------------------- |
| Sign In          | _<img src="https://github.com/user-attachments/assets/ab7fb128-bdaf-467d-adf0-e44618a99658" width="250"/>_   |
| Sign Up          | _<img src="https://github.com/user-attachments/assets/c53a2b17-508d-4fb8-bc23-994e08363316" width="250"/>_   |
| Home / Chat List | _<img src="https://github.com/user-attachments/assets/4a813dc1-c892-4bac-8f93-5c8cf0fd16c2" width="250"/>_     |
| Chat Room        | _<img src="https://github.com/user-attachments/assets/89928b6d-9617-4e77-b5d0-769cbadbc8dd" width="250"/>_ |

---

## Contributing

Contributions are welcome! To get started:

1. **Fork** the repository
2. **Create a feature branch** — `git checkout -b feature/your-feature`
3. **Commit your changes** — `git commit -m "Add your feature"`
4. **Push to the branch** — `git push origin feature/your-feature`
5. **Open a Pull Request** with a clear description of the changes

Please ensure your code follows the existing project conventions and test on at least one platform before submitting.

---

## License

This project is available for personal and educational use. See the repository for specific license terms.

---

<p align="center">
  Built with React Native, Expo & Firebase
</p>
