import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "CodeCraft Studio - Transform Designs Into Code",
  description:
    "Upload your Figma files and images to generate beautiful, responsive websites with our smart code generator.",
  generator: "CodeCraft Studio",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
