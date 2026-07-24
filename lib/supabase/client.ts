"use client"

import { createBrowserClient } from "@supabase/ssr"
import type { Database } from "@/types/supabase"
import { clientEnv } from "@/lib/env"

/**
 * Browser Supabase client. Use inside Client Components / hooks only.
 * Server Components and Route Handlers should use lib/supabase/server.ts.
 * See .claude/rules/architecture-rules.md — no ad hoc client instantiation
 * outside this file.
 */
export function createClient() {
  return createBrowserClient<Database>(
    clientEnv.NEXT_PUBLIC_SUPABASE_URL,
    clientEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}
