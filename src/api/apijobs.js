import supabaseClient from "../config/supabase";

export async function getJobs(session, {location , company_id , searchQuery}) {
  const supabase = supabaseClient(session);
  const { data, error } = await supabase.from("jobs").select("*");

  if (error) {
    throw error;
  }

  return data;
}