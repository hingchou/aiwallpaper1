import { createClient } from "@supabase/supabase-js";

export function getSupabaseClient() {
  const supabaseUrl = process.env.SUPABASE_URL || "";

  console.log("DEBUG ENV Check:", {
    url: process.env.SUPABASE_URL ? "Exists" : "Missing",
    anon_key: process.env.SUPABASE_ANON_KEY ? "Exists" : "Missing",
    service_key: process.env.SUPABASE_SERVICE_ROLE_KEY ? "Exists" : "Missing",
    // Check if user mistakenly used NEXT_PUBLIC_ prefix in Vercel
    next_public_url: process.env.NEXT_PUBLIC_SUPABASE_URL ? "Exists" : "Missing",
  });

  let supabaseKey = process.env.SUPABASE_ANON_KEY || "";
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  }

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase URL or key is not set");
  }

  const client = createClient(supabaseUrl, supabaseKey);

  return client;
}
