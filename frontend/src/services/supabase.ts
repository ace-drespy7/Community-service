const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabaseConfig = {
  url: supabaseUrl,
  anonKey: supabaseAnonKey,
}

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? {
      url: supabaseUrl,
      anonKey: supabaseAnonKey,
      isConfigured: true,
    }
  : {
      url: '',
      anonKey: '',
      isConfigured: false,
    }
