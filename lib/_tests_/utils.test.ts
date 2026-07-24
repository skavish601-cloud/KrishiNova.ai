import { describe, expect, it } from "vitest"
import { cn } from "@/lib/utils"

describe("cn", () => {
  it("merges plain class strings", () => {
    expect(cn("p-2", "text-sm")).toBe("p-2 text-sm")
  })

  it("resolves conflicting Tailwind classes to the last one", () => {
    expect(cn("p-2", "p-4")).toBe("p-4")
  })

  it("drops falsy values", () => {
    expect(cn("p-2", false && "hidden", undefined, "text-sm")).toBe(
      "p-2 text-sm"
    )
  })
})
