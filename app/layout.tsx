import type { Metadata } from "next"
import "@fontsource-variable/inter"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { profile } from "@/data/profile"

export const metadata: Metadata = {
  ...(process.env.SITE_URL ? { metadataBase: new URL(process.env.SITE_URL) } : {}),
  title: { default: profile.name + " | " + profile.title, template: "%s | " + profile.name },
  description: profile.description,
  openGraph: { title: profile.name + " | " + profile.title, description: profile.description, type: "website" },
  twitter: { card: "summary_large_image", title: profile.name + " | " + profile.title, description: profile.description },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="home"><a className="skip-link" href="#main">Skip to content</a>{children}<Analytics /></body></html>
}
