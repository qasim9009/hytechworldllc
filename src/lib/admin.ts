import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { connected, publicKey, sessionCookie, url, type Database } from "./supabase";

/** The database as whoever is signed in. It applies its own rules to everything they ask. */
export async function asSignedIn() {
  const jar = await cookies();

  return createServerClient<Database>(url, publicKey, {
    cookieOptions: sessionCookie,
    cookies: {
      getAll: () => jar.getAll(),
      setAll(list) {
        try {
          for (const { name, value, options } of list) jar.set(name, value, options);
        } catch {
          // A page can't set cookies. It doesn't have to: src/proxy.ts did, just before it.
        }
      },
    },
  });
}

/** Who is signed in, or nobody. */
export const getAdmin = cache(async () => {
  if (!connected) return null;

  const db = await asSignedIn();
  const { data } = await db.auth.getClaims();
  if (data?.claims.app_metadata?.role !== "admin") return null;

  return { db, email: data.claims.email ?? "" };
});

/** Every admin page and every admin action starts with this. Anyone else is sent to sign in. */
export async function requireAdmin() {
  return (await getAdmin()) ?? redirect("/admin/sign-in");
}
