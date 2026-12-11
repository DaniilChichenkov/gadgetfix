import { redirect } from "react-router";
import { createClient } from "./supabase.server";

export default async function requireAdmin(request: Request) {
  const { supabase, headers } = createClient(request);

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw redirect("/ru/login-employee", { headers });
  }

  if (user.app_metadata.role !== "admin") {
    throw new Response("Forbidden", {
      status: 403,
      headers,
    });
  }

  return { user, supabase, headers };
}
