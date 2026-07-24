import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import type { Database } from "@/types/supabase"
import { clientEnv } from "@/lib/env"

/**
 * Server Supabase client for use in Server Components, Route Handlers,
 * and Server Actions. Reads/writes the user's session via cookies so
 * RLS is enforced as the authenticated user, not an elevated role.
 */
export function createClient() {
  const cookieStore = cookies()

  return createServerClient<Database>(
    clientEnv.NEXT_PUBLIC_SUPABASE_URL,
    clientEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Called from a Server Component that can't set cookies —
            // safe to ignore if middleware refreshes the session.
          }
        },
      },
    }
  )
}
