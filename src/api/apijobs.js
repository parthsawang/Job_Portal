import supabaseClient from "../config/supabase";

export async function getJobs(accessToken) {
  const supabase = supabaseClient(accessToken);
  const { data, error } = await supabase.from("jobs").select("*");

  if (error) {
    throw error;
  }

  return data;
}