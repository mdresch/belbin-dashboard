import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Client } from "appwrite"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Belbin Team Role Analysis Dashboard",
  description: "Analyze team communication and Belbin role coverage",
    generator: 'v0.dev'
}

const client = new Client();
client
    .setEndpoint('https://fra.cloud.appwrite.io/v1')
    .setProject('66c35ae90013006e3f71');

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}



import './globals.css'