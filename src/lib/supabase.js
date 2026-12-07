import { createClient } from "@supabase/supabase-js";

const url =
    import.meta.env.VITE_SUPABASE_URL;
const anonKey =
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

// null when the .env file is missing, so the site still renders.
export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null;