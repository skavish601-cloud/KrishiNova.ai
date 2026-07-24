import { FieldLedgerCard } from "@/components/dashboard/FieldLedgerCard"
import { EmptyFieldsState } from "@/components/dashboard/EmptyFieldsState"
import { TaskList } from "@/components/dashboard/TaskList"
import { dictionary, type AppLanguage } from "@/lib/i18n/dictionary"
import { getFields, getOpenTasks } from "@/lib/fields"

// Server Component by default — data is fetched here and passed down,
// per the data-flow rule in .claude/rules/architecture-rules.md.
export default async function DashboardPage() {
  // TODO(auth): replace with the signed-in farmer's stored preference
  // once auth is wired up (Stage 7 follow-up). Defaulting to Hindi
  // since it's the primary language for the target audience.
  const lang: AppLanguage = "hi"
  const t = dictionary[lang].dashboard

  const [fields, tasks] = await Promise.all([getFields(), getOpenTasks()])

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-leaf-900">{t.title}</h1>
        <p className="text-ink-muted">{t.subtitle}</p>
      </header>

      <section aria-labelledby="fields-heading" className="mb-8">
        <h2 id="fields-heading" className="sr-only">
          {t.title}
        </h2>
        {fields.length === 0 ? (
          <EmptyFieldsState lang={lang} />
        ) : (
          <div className="flex flex-col gap-3">
            {fields.map((field) => (
              <FieldLedgerCard key={field.id} field={field} lang={lang} />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="tasks-heading">
        <h2 id="tasks-heading" className="sr-only">
          {t.tasks}
        </h2>
        <TaskList tasks={tasks} lang={lang} />
      </section>
    </main>
  )
}
