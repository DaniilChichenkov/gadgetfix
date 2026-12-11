import { redirect } from "react-router";
import { createClient } from "./supabase.server";

export async function requireUser(request: Request) {
  const { supabase, headers } = createClient(request);

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw redirect("/login", { headers });
  }

  return { user, supabase, headers };
}
