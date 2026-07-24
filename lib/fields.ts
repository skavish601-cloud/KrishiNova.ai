import { createClient } from "@/lib/supabase/server"
import type { Tables } from "@/types/supabase"

export type FieldWithCrop = Tables<"fields"> & {
  crops: Pick<Tables<"crops">, "id" | "name_en" | "name_hi" | "icon"> | null
}

/**
 * Fetch the current user's fields, most recently updated first, with
 * their crop joined in. RLS restricts this to the authenticated user's
 * own rows — no manual user_id filter needed, but selecting only the
 * needed columns keeps the query efficient.
 * See .claude/agents/supabase-engineer.md and docs/database/schema.md.
 */
export async function getFields(): Promise<FieldWithCrop[]> {
  const supabase = createClient()

  const { data, error } = await supabase
    .from("fields")
    .select(
      "id, name, area_acres, health_status, planting_date, expected_harvest_date, photo_url, crop_id, crops(id, name_en, name_hi, icon)"
    )
    .order("updated_at", { ascending: false })

  if (error) {
    // Never surface raw Postgres errors to farmers — log for debugging,
    // return an empty result, and let the UI show its own empty state.
    console.error("getFields failed:", error.message)
    return []
  }

  return data as FieldWithCrop[]
}

/**
 * Fetch the current user's open (non-completed) tasks, soonest due first.
 */
export async function getOpenTasks(limit = 5): Promise<Tables<"tasks">[]> {
  const supabase = createClient()

  const { data, error } = await supabase
    .from("tasks")
    .select("id, title, due_date, priority, status, field_id")
    .in("status", ["pending", "in_progress"])
    .order("due_date", { ascending: true, nullsFirst: false })
    .limit(limit)

  if (error) {
    console.error("getOpenTasks failed:", error.message)
    return []
  }

  return data as Tables<"tasks">[]
}
