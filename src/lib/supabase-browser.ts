"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "./catalog";

// One Supabase client for the admin page (login, saving, image upload).
let client: SupabaseClient | null = null;

export function supabase() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  client ??= createClient(SUPABASE_URL, SUPABASE_KEY);
  return client;
}
