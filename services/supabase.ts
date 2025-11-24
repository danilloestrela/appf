import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bapngncvmkizmfrlydqw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFub24iLCJpYXQiOjE3NjM5MzU2ODYsImV4cCI6MjA3OTUxMTY4Nn0.3Q-fkbzlsvIRetERJ60MIdTUXKLOm0C1XPAfV8wzVM4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper to get profile since auth.user doesn't contain custom fields like role by default in the session object immediately without custom claims
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
    
  return { data, error };
}