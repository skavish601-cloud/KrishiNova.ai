import { cn } from "@/lib/utils"
import type { HTMLAttributes } from "react"

type BadgeTone = "good" | "moderate" | "poor" | "neutral"

const toneClasses: Record<BadgeTone, string> = {
  good: "bg-leaf-50 text-leaf-700 border-leaf-200",
  moderate: "bg-marigold-100 text-marigold-700 border-marigold-500/40",
  poor: "bg-ledger-red/10 text-ledger-red border-ledger-red/30",
  neutral: "bg-soil-200/40 text-soil-700 border-soil-200",
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
}

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        toneClasses[tone],
        className
      )}
      {...props}
    />
  )
}
