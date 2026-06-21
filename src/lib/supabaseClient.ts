import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey && supabaseUrl !== 'https://your-supabase-project-id.supabase.co');

if (!isSupabaseConfigured && typeof window !== 'undefined') {
  console.warn(
    'ASG Threat Intelligence Web App: Supabase is NOT configured. The app will run in "Demo Mode" with simulated database operations and local authentication. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file to connect your database.'
  );
}

// Instantiate the client only if configured.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
