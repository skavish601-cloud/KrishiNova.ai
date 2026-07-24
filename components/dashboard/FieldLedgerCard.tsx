import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { dictionary, type AppLanguage } from "@/lib/i18n/dictionary"
import type { FieldWithCrop } from "@/lib/fields"

const spineColor = {
  good: "bg-leaf-500",
  moderate: "bg-marigold-500",
  poor: "bg-ledger-red",
} as const

const healthLabelKey = {
  good: "healthGood",
  moderate: "healthModerate",
  poor: "healthPoor",
} as const

const healthTone = {
  good: "good",
  moderate: "moderate",
  poor: "poor",
} as const

interface FieldLedgerCardProps {
  field: FieldWithCrop
  lang: AppLanguage
}

/**
 * A single field, styled as a ledger index card: a colored "spine" on
 * the left signals health status at a glance — the same function a
 * farmer's paper khata serves with colored tabs — with the detail
 * available as text and an icon, never color alone.
 */
export function FieldLedgerCard({ field, lang }: FieldLedgerCardProps) {
  const t = dictionary[lang].dashboard
  const health = field.health_status ?? "good"
  const cropName =
    lang === "hi" ? field.crops?.name_hi : field.crops?.name_en

  return (
    <Link
      href={`/dashboard/fields/${field.id}`}
      className="block focus-visible:outline-none"
    >
      <Card className="flex overflow-hidden transition-shadow hover:shadow-md">
        <div
          className={cn("w-1.5 shrink-0", spineColor[health])}
          aria-hidden
        />
        <CardContent className="flex w-full items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="truncate font-semibold text-ink">{field.name}</p>
            <p className="truncate text-sm text-ink-muted">
              {cropName ?? "—"} · {" "}
              <span className="figures">{field.area_acres}</span>{" "}
              {t.areaAcres}
            </p>
          </div>
          <Badge tone={healthTone[health]}>{t[healthLabelKey[health]]}</Badge>
        </CardContent>
      </Card>
    </Link>
  )
}
