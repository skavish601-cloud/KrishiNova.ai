import Link from "next/link"
import { Sprout } from "lucide-react"
import { dictionary, type AppLanguage } from "@/lib/i18n/dictionary"

export function EmptyFieldsState({ lang }: { lang: AppLanguage }) {
  const t = dictionary[lang].dashboard

  return (
    <div className="flex flex-col items-center gap-3 rounded-card border border-dashed border-soil-200 bg-white/40 p-8 text-center">
      <Sprout className="h-8 w-8 text-leaf-500" aria-hidden />
      <p className="text-ink-muted">{t.noFields}</p>
      <Link
        href="/dashboard/fields/new"
        className="rounded-full bg-leaf-700 px-4 py-2 text-sm font-medium text-white hover:bg-leaf-900"
      >
        {t.noFieldsAction}
      </Link>
    </div>
  )
}
