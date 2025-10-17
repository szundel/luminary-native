import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Read from environment variables. Expo supports process.env for build-time vars.
const SUPABASE_URL = process.env.SUPABASE_URL ?? ''
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY ?? ''

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  // Not throwing to avoid breaking dev environment; console.warn instead.
  // Ensure .env or app config provides these values in production.
  console.warn('Supabase: SUPABASE_URL or SUPABASE_ANON_KEY is not set')
}

export const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export default supabase
