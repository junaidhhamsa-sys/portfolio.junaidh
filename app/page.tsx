import { About } from "@/components/About"
import { Contact } from "@/components/Contact"
import { Experience } from "@/components/Experience"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { Navbar } from "@/components/Navbar"
import { Projects } from "@/components/Projects"
import { Skills } from "@/components/Skills"
import { TechnologyStrip } from "@/components/TechnologyStrip"
import { profile, socials } from "@/data/profile"

export const metadata = process.env.SITE_URL ? { alternates: { canonical: "/" } } : {}

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.description,
    ...(process.env.SITE_URL ? { url: process.env.SITE_URL, image: new URL(profile.portrait, process.env.SITE_URL).href } : {}),
    sameAs: socials.filter(item => item.label !== "Email" && item.url).map(item => item.url),
  }
  return <>
    <Navbar />
    <main className="shell" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero /><TechnologyStrip /><About /><Skills /><Projects /><Experience /><Contact />
    </main>
    <Footer />
  </>
}
