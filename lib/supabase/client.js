import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && key);

// Only the public anon key is used. All access is governed by Row Level Security (see supabase/schema.sql).
export function getSupabase() {
  if (!isSupabaseConfigured) return null;
  return createClient(url, key);
}

let browserClient;
export function getBrowserSupabase() {
  if (!isSupabaseConfigured) return null;
  if (!browserClient) browserClient = createClient(url, key);
  return browserClient;
}
