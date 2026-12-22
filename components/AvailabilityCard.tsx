import { ArrowUpRight } from "lucide-react"

export function AvailabilityCard() {
  return <aside className="availability" aria-label="Work availability">
    <div>
      <p className="availability-label">Open to opportunities</p>
      <p className="availability-title">Available for work</p>
      <p className="availability-description">Let&apos;s build intelligent solutions together.</p>
    </div>
    <a href="#contact" className="icon-button availability-link" aria-label="Contact Junaidh about work">
      <ArrowUpRight size={22} aria-hidden="true" />
    </a>
  </aside>
}
