import type { Config } from "tailwindcss"

// Design tokens grounded in the physical "khata" (farm ledger) that
// Indian farmers already use to track fields, crops, and expenses by
// hand — ruled paper, a colored spine/tab per entry, stamped figures.
// See docs/frontend/components.md for how these get used.
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#EEF0E2", // ledger page — warm, slightly green-gray, not straight cream
          dark: "#171A14",
        },
        ink: {
          DEFAULT: "#1C2318", // near-black with a green undertone
          muted: "#4B5245",
        },
        leaf: {
          50: "#EAF1E8",
          200: "#B9D2B4",
          500: "#3E7D44", // primary — field health "good", primary actions
          700: "#2F5233",
          900: "#1B331E",
        },
        soil: {
          200: "#D9C6B0",
          500: "#8A5A34", // secondary — borders, muted UI
          700: "#6B4226",
        },
        marigold: {
          100: "#F7E4BE",
          500: "#D98E2B", // accent — field health "moderate", highlights
          700: "#A96A1B",
        },
        ledger: {
          red: "#A63D2F", // field health "poor" / alerts — like red ink corrections
        },
      },
      fontFamily: {
        sans: ["var(--font-ui)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-data)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        card: "0.5rem",
      },
      backgroundImage: {
        "ruled-lines":
          "repeating-linear-gradient(to bottom, transparent, transparent 27px, rgba(28,35,24,0.06) 28px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
