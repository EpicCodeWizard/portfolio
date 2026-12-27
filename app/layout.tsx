import type React from "react"
import type { Metadata } from "next"
import { Albert_Sans } from "next/font/google"
import "./globals.css"

const albertSans = Albert_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-albert",
})

export const metadata: Metadata = {
  title: "Sarvesh Madullapalli - Software Engineer",
  description:
    "Software engineer working on AI agent evaluation, low-latency Rust systems, and ML research. Studying Computer Science and Engineering and Physics at UCLA.",
  icons: { icon: "data:," },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={albertSans.variable}>
      <body>{children}</body>
    </html>
  )
}
