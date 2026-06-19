import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';

export interface UserProfile {
  id: string;
  name: string;
  avatar_url?: string;
  phone?: string;
  platform?: 'android' | 'ios';
  streak_count: number;
  last_session_date?: string;
  allowed_apps: string[];
  grace_period_seconds: number;
}

interface AuthState {
  session: Session | null;
  user: User | null;
  profile: UserProfile | null;
  setSession: (session: Session | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  profile: null,
  setSession: (session) => set({ session, user: session?.user || null }),
  setProfile: (profile) => set({ profile }),
  logout: () => set({ session: null, user: null, profile: null }),
}));
