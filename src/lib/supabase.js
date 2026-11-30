import { createClient } from '@supabase/supabase-js';

// Read environment variables (supports both Vite and Next.js public prefixes)
const rawUrl = 
  import.meta.env.VITE_SUPABASE_URL || 
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL;

const rawKey = 
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Sanitize inputs (auto-clean accidental duplicate protocol e.g. "hhttps://" and whitespace)
export const sanitizeUrl = (url) => {
  if (!url) return '';
  let clean = url.trim();
  if (clean.startsWith('hhttps://')) clean = clean.replace('hhttps://', 'https://');
  return clean;
};

export const sanitizeKey = (key) => {
  if (!key) return '';
  let clean = key.trim();
  if (clean.startsWith('ssb_')) clean = clean.replace('ssb_', 'sb_');
  return clean;
};

const supabaseUrl = sanitizeUrl(rawUrl);
const supabaseKey = sanitizeKey(rawKey);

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
