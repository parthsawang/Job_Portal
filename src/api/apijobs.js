import supabaseClient from "../config/supabase";

export async function getJobs(
  accessToken,
  { location, company_id, searchQuery } = {},
) {
  const supabase = supabaseClient(accessToken);
  let query = supabase
    .from("jobs")
    .select(
      "id, title, description, location, company:companies!inner(*), saved_jobs(id)",
    );

  if (location) {
    query = query.eq("location", location);
  }

  if (company_id !== undefined && company_id !== null) {
    query = query.eq("company_id", company_id);
  }

  if (searchQuery) {
    query = query.eq("title", `%${searchQuery}`);
  }

  const { data, error } = await query;
  if (error) {
    throw error;
  }

  return data;
}