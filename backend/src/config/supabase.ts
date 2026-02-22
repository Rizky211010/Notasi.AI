import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { env } from './env';

// Check if Supabase is configured
const isSupabaseConfigured = Boolean(env.SUPABASE_URL && env.SUPABASE_ANON_KEY);

// Create Supabase client only if configured
let supabaseClient: SupabaseClient | null = null;
let supabaseAdminClient: SupabaseClient | null = null;

if (isSupabaseConfigured) {
  supabaseClient = createClient(
    env.SUPABASE_URL!,
    env.SUPABASE_ANON_KEY!,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: false,
      },
    }
  );

  supabaseAdminClient = createClient(
    env.SUPABASE_URL!,
    env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

export const supabase = supabaseClient;
export const supabaseAdmin = supabaseAdminClient;
export { isSupabaseConfigured };

// Database types
export interface User {
  id: string;
  email: string;
  password_hash: string;
  name: string | null;
  created_at: string;
  updated_at: string;
}

export interface Conversion {
  id: string;
  user_id: string | null;
  conversion_type: 'balok-to-angka' | 'angka-to-balok' | 'omr';
  input_file_name: string | null;
  input_data: string | null;
  output_data: string | null;
  output_file_path: string | null;
  status: 'processing' | 'completed' | 'failed';
  accuracy: number | null;
  error_message: string | null;
  processing_time_ms: number | null;
  created_at: string;
  updated_at: string;
}

export interface FileRecord {
  id: string;
  conversion_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  file_path: string;
  created_at: string;
}
