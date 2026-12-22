import { contactConfigured } from "@/data/contact"
import { ContactForm } from "./ContactForm"
import { SocialLinks } from "./SocialLinks"

export function Contact() {
  return <section className="contact section" id="contact" aria-labelledby="contact-title">
    <div><h2 id="contact-title">Let&apos;s Build Something Intelligent.</h2><SocialLinks /></div>
    {contactConfigured() && <ContactForm configured />}
  </section>
}
