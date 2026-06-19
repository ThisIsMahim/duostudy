# Milestone 1: MVP (10-Day Sprint)

The 10-day sprint to build the DuoStudy MVP.

## Objective
Ship a working app used by two people on Day 10. The breach system and camera must work. Everything else is secondary.

## Phases

### Phase 1: Auth & Backend (Days 1-2)
- [ ] Initialize Supabase project
- [ ] Create Postgres schema with RLS
- [ ] Setup Auth flow and Zustand store
- [ ] Configure Agora account

### Phase 2: Room Flow (Days 3-4)
- [ ] Create room screen
- [ ] Join room screen
- [ ] Subject picker
- [ ] Waiting room with Supabase Realtime sync

### Phase 3: Camera & Session UI (Days 5-6)
- [ ] Agora video integration
- [ ] Dual split view UI
- [ ] Subject chips, timer, nudge UI
- [ ] Take a Break flow

### Phase 4: Enforcement (Days 7-8)
- [ ] Android Native Module: UsageStatsManager + SYSTEM_ALERT_WINDOW
- [ ] Call exemption (PhoneStateListener)
- [ ] Sync breach events to Supabase
- [ ] Push notifications

### Phase 5: Stats & Settings (Day 9)
- [ ] Session summary screen
- [ ] Streak counter
- [ ] History log
- [ ] Settings screen and allowed apps manager

### Phase 6: Onboarding & Polish (Day 10)
- [ ] 5-step onboarding tutorial
- [ ] iOS honor system screen
- [ ] Deep links for room joining
- [ ] Final bug fixes and APK build
