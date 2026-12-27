"use client"

import { ArrowUpRight } from "lucide-react"
import { useEffect, useRef } from "react"

// Distance in pixels from the arrow at which the card text starts to appear.
const REACH = 180

export function AvailabilityCard() {
  const card = useRef<HTMLElement>(null)
  const arrow = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    function show(near: number) {
      card.current?.style.setProperty("--near", near.toFixed(3))
    }
    function move(event: PointerEvent) {
      const box = arrow.current?.getBoundingClientRect()
      if (!box || event.pointerType === "touch") return
      // 0 when the pointer is on the arrow, then grows as it moves away.
      const x = Math.max(box.left - event.clientX, 0, event.clientX - box.right)
      const y = Math.max(box.top - event.clientY, 0, event.clientY - box.bottom)
      show(Math.max(0, 1 - Math.hypot(x, y) / REACH))
    }
    const hide = () => show(0)
    window.addEventListener("pointermove", move)
    document.documentElement.addEventListener("pointerleave", hide)
    return () => {
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", hide)
    }
  }, [])

  return <aside ref={card} className="availability" aria-label="Work availability">
    <div className="availability-text">
      <p className="availability-label">Open to opportunities</p>
      <p className="availability-title">Available for work</p>
      <p className="availability-description">Let&apos;s build intelligent solutions together.</p>
    </div>
    <a ref={arrow} href="#contact" className="icon-button availability-link" aria-label="Contact Junaidh about work">
      <ArrowUpRight size={22} aria-hidden="true" />
    </a>
  </aside>
}
