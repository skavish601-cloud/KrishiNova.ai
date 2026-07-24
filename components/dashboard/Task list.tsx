import { Circle, CircleAlert } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { dictionary, type AppLanguage } from "@/lib/i18n/dictionary"
import { cn } from "@/lib/utils"
import type { Tables } from "@/types/supabase"

const priorityIcon = {
  high: CircleAlert,
  medium: Circle,
  low: Circle,
} as const

interface TaskListProps {
  tasks: Tables<"tasks">[]
  lang: AppLanguage
}

export function TaskList({ tasks, lang }: TaskListProps) {
  const t = dictionary[lang].dashboard

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.tasks}</CardTitle>
      </CardHeader>
      <CardContent className="bg-ruled-lines">
        {tasks.length === 0 ? (
          <p className="py-4 text-sm text-ink-muted">{t.noTasks}</p>
        ) : (
          <ul className="divide-y divide-soil-200/60">
            {tasks.map((task) => {
              const Icon = task.priority
                ? priorityIcon[task.priority]
                : Circle
              return (
                <li
                  key={task.id}
                  className="flex items-center gap-3 py-2.5 text-sm"
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      task.priority === "high"
                        ? "text-ledger-red"
                        : "text-soil-500"
                    )}
                    aria-hidden
                  />
                  <span className="flex-1 truncate">{task.title}</span>
                  {task.due_date && (
                    <span className="figures text-xs text-ink-muted">
                      {task.due_date}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
