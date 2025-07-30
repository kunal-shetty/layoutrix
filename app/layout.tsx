import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Layoutrix - Transform Designs Into Code",
  description:
    "Upload your Figma files and images to generate beautiful, responsive websites with our smart code generator.",
  generator: "Layoutrix",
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
