import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "FarmMitra AI",
  description: "An AI-powered agriculture assistant for Indian farmers.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
