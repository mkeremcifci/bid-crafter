import { createClient } from "@/lib/supabase/server";
import HeaderClient from "./HeaderClient";

/**
 * Server Component wrapper for the Header.
 * Fetches auth state server-side and passes it to the client component.
 */
export default async function Header() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const headerUser = user
    ? {
        email: user.email || "",
        name: user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
      }
    : null;

  return <HeaderClient user={headerUser} />;
}
