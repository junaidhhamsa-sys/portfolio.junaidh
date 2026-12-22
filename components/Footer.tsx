import { profile } from "@/data/profile"
import { SocialLinks } from "./SocialLinks"

export function Footer() {
  return <footer className="shell footer">
    <div className="footer-identity">
      <span className="monogram" aria-hidden="true">{profile.initials}</span>
      <strong>{profile.name}</strong>
    </div>
    <SocialLinks />
  </footer>
}
