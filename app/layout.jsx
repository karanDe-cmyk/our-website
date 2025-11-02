import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata = {
  title: "DevForge - Professional Software Development Services",
  description: "Custom software development, web apps, mobile apps, and cloud solutions for innovative businesses.",
  keywords: "software development, web development, mobile apps, cloud solutions, Next.js",
  metadataBase: new URL("https://devforge.example.com"),
  openGraph: {
    title: "DevForge - Professional Software Development Services",
    description: "Custom software development, web apps, mobile apps, and cloud solutions for innovative businesses.",
    url: "https://devforge.example.com",
    siteName: "DevForge",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
