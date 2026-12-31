import supabaseClient from "../config/supabase";

export async function getJobs(
  accessToken,
  { location, company_id, searchQuery } = {},
) {
  const supabase = supabaseClient(accessToken);
  let query = supabase.from("jobs").select("id, title");


  if(location){
    query = query.eq("location" , location);
  }

  if (company_id) {
    query = query.eq("company_id", company_id);
  }

  if(searchQuery){
    query = query.ilike("title", `%${searchQuery}%`);
  }

  const { data, error } = await query;
  if (error) {
    throw error;
  }

  return data;
}