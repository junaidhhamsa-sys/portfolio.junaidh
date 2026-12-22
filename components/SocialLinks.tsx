import { Github, Linkedin, Mail } from "lucide-react"
import { socials } from "@/data/profile"

const icons = { LinkedIn: Linkedin, GitHub: Github, Email: Mail }

export function SocialLinks() {
  const available = socials.filter(social => social.url)
  if (!available.length) return null
  return <ul className="socials" aria-label="Contact profiles">
    {available.map(({ label, url, text }) => {
      const Icon = icons[label as keyof typeof icons]
      const external = url?.startsWith("http")
      return <li key={label}><a href={url} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}><Icon size={19} aria-hidden="true" /> {text ?? label}</a></li>
    })}
  </ul>
}
