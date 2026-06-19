import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Note: Replace these with your actual Supabase project URL and anon key.
// In a production app, these should be loaded from environment variables (e.g., process.env.EXPO_PUBLIC_SUPABASE_URL).
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // For a production bare workflow React Native app, you should provide a custom storage adapter
    // such as @react-native-async-storage/async-storage to persist the session securely.
    // e.g., import AsyncStorage from '@react-native-async-storage/async-storage';
    // storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
