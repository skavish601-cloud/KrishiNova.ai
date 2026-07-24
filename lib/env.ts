import { z } from "zod"

/**
 * Validates required environment variables at startup rather than
 * accessing process.env.X scattered through the app.
 * See .claude/rules/coding-standards.md and docs/environment-variables.md.
 */
const clientEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
})

const serverEnvSchema = clientEnvSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  ANTHROPIC_API_KEY: z.string().min(1).optional(),
  OPENAI_API_KEY: z.string().min(1).optional(),
  GEMINI_API_KEY: z.string().min(1).optional(),
  BHASHINI_API_KEY: z.string().min(1).optional(),
})

function loadClientEnv() {
  const parsed = clientEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  })

  if (!parsed.success) {
    throw new Error(
      `Invalid client environment variables: ${parsed.error.message}`
    )
  }

  return parsed.data
}

function loadServerEnv() {
  const parsed = serverEnvSchema.safeParse(process.env)

  if (!parsed.success) {
    throw new Error(
      `Invalid server environment variables: ${parsed.error.message}`
    )
  }

  return parsed.data
}

export const clientEnv = loadClientEnv()

// Only call on the server — will throw if used in a client component.
export const getServerEnv = () => loadServerEnv()
