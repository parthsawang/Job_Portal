
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const supabaseClient = (accessToken) => {
  return createClient(supabaseUrl, supabaseKey, {
    accessToken: async () => accessToken ?? null,
  })
}

export default supabaseClient;
