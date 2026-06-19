# DuoStudy 📚👀

DuoStudy is an accountability app for two people who want to study or work simultaneously and keep each other honest. The core problem it solves: you tell your partner you're studying but there's no way to verify it — and no real consequence for drifting to Instagram or TikTok.

DuoStudy solves this with **live dual camera feeds**, **real-time subject tracking**, and **automatic app monitoring** that alerts your partner the moment you leave the session without permission.

The goal is not surveillance. The goal is mutual accountability — the same reason people go to the library with a friend instead of studying at home alone.

## 🚀 Core Features

- **Live Session UI**: Dual camera split view powered by Agora WebRTC so you and your partner can see each other.
- **App Monitoring & Enforcement (Android)**: Full enforcement via `UsageStatsManager` + `SYSTEM_ALERT_WINDOW` overlay. Foreground app detection polls and alerts your partner if you open a non-allowed app after a configurable grace period.
- **Honor System (iOS)**: Apple sandboxing prevents foreground app detection, so iOS users rely on a trust-based system where camera and visibility still apply.
- **Configurable Breaks & Grace Periods**: Need to step away? Take a declared break so monitoring pauses. Returned a text? Do it within the 15-60s grace period.
- **Allowed Apps List**: Pre-define study-safe apps (e.g., Notion, Chrome, Anki, Spotify) that won't trigger a breach. Phone calls are automatically exempt.
- **Real-Time Sync**: Powered by Supabase Realtime for instant room state, waiting room status, and breach events.
- **Session Stats & Streaks**: Track your study hours, session summaries, and maintain your study streak.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React Native (Expo bare workflow)
- **Navigation**: React Navigation v6
- **State Management**: Zustand
- **Animations**: React Native Reanimated 3
- **Video / WebRTC**: Agora SDK (React Native)

### Backend
- **Database & Auth**: Supabase (Postgres)
- **Real-time**: Supabase Realtime subscriptions
- **Push Notifications**: Expo Notifications + FCM (Android) + APNs (iOS)

## 📦 Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)
- Expo CLI
- Supabase Project & API Keys
- Agora App ID

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ThisIsMahim/duostudy.git
   cd duostudy
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup Environment Variables:
   Create a `.env` file and configure your Supabase and Agora keys:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   EXPO_PUBLIC_AGORA_APP_ID=your_agora_app_id
   ```

4. Run the app:
   ```bash
   npm run start
   # or
   npx expo start
   ```

## 📜 License
This project is for personal use and portfolio demonstration.
