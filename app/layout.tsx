import type React from "react"
import type { Metadata } from "next"
import { Roboto, Roboto_Slab } from "next/font/google"
import "./globals.css"

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-text",
})

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-title",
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
    <html lang="en" className={`${roboto.variable} ${robotoSlab.variable}`}>
      <body>{children}</body>
    </html>
  )
}
