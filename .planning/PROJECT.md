# DuoStudy

## What This Is
DuoStudy is an accountability app for two people who want to study or work simultaneously and keep each other honest. It features live dual camera feeds, real-time subject tracking, and automatic app monitoring that alerts your partner the moment you leave the session without permission. 

**Core Insight**: The goal is mutual accountability, not surveillance.

## Requirements

### Validated
- ✓ Supabase project configuration (Postgres, RLS)
- ✓ Basic Zustand state management
- ✓ Design tokens and theme system

### Active
- [ ] Onboarding & Setup (Welcome, Permissions, Partner setup)
- [ ] Rooms & Sessions (Create/join, waiting room, goal/pomodoro modes)
- [ ] Live Session UI (Split camera, subject chips, timer, break flow)
- [ ] App Monitoring & Enforcement (Android UsageStatsManager overlay, iOS honor system)
- [ ] Notifications (Push alerts, nudges)
- [ ] Stats & History (Streaks, session summary)
- [ ] Settings (Camera toggle, grace period, allowed apps)

### Out of Scope
- [ ] Group rooms (3-4 people)
- [ ] Weekly study heatmap
- [ ] Shared to-do list inside session
- [ ] Public leaderboards / community
- [ ] Gamification beyond streaks
- [ ] Web/Desktop versions
- [ ] AI-powered study suggestions

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| iOS enforcement | Honor system due to OS sandboxing | Pending |
| Phone calls | Exempt from breach to avoid interrupting real calls | Pending |
| Video infra | Agora SDK for React Native WebRTC | Pending |
| Real-time sync | Supabase Realtime to reuse existing DB connection | Pending |

---
*Last updated: 2026-06-19 after initialization*
