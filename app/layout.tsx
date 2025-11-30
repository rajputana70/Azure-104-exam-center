import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Azure AZ-104 Exam Center - Microsoft Administrator Certification Prep",
  description:
    "Complete preparation platform for Azure Administrator (AZ-104) certification with practice exams, learning modules, and interactive resources.",
  keywords: "Azure, AZ-104, Microsoft Azure Administrator, exam preparation, certification",
  openGraph: {
    title: "Azure AZ-104 Exam Center",
    description: "Master Azure Administrator certification with comprehensive practice exams and learning resources.",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0078D4",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
