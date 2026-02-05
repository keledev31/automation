import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lead Automation - Capture, Qualify, and Convert Effortlessly",
  description: "Automate your lead generation and qualification process with AI-powered systems. Capture leads, group them by qualification, and nurture with personalized AI communication.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-text`}>
        {children}
      </body>
    </html>
  )
}
