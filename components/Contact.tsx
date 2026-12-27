import { contactConfigured } from "@/data/contact"
import { profile } from "@/data/profile"
import { ContactForm } from "./ContactForm"
import { SocialLinks } from "./SocialLinks"

export function Contact() {
  return <section className="contact section" id="contact" aria-labelledby="contact-title">
    <div><h2 id="contact-title">Let&apos;s Build Something Intelligent.</h2><SocialLinks />
      <div className="footer-identity contact-identity">
        <span className="monogram" aria-hidden="true">{profile.initials}</span>
        <strong>{profile.name}</strong>
      </div>
    </div>
    {contactConfigured() && <ContactForm configured />}
  </section>
}
