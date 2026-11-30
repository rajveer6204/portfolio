import { createClient } from '@supabase/supabase-js';

// Read Vite environment variables (supports both current publishable key and legacy anon key)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = 
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 
  import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Checks if real credentials have been provided in the .env file.
 * Returns true if valid keys are detected, false if placeholders are present.
 */
export const isSupabaseConfigured = () => {
  return Boolean(
    supabaseUrl &&
    supabaseKey &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('YOUR_SUPABASE') &&
    !supabaseKey.includes('YOUR_SUPABASE')
  );
};

/**
 * Supabase client instance.
 * Safe to import anywhere: returns null if credentials are not yet added to prevent runtime crashes.
 */
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseKey)
  : null;
