# Architecture

The application uses a standard React Native component-based architecture with global state management via Zustand.

## Key Patterns
- **State Management**: Zustand stores will handle session state (timers, active subject), user preferences, and room coordination.
- **Data Layer**: Supabase SDK instances provide data fetching and real-time syncing for collaborative study sessions.
- **Theming**: Centralized theme object (`src/theme/theme.ts`) dictates colors, typography, and layouts to ensure the strict visual brand.

## Backend Architecture
- **Supabase**: Handles auth, profiles, and active study rooms/sessions. Real-time subscriptions are critical for syncing timers and state between partners in a session.
