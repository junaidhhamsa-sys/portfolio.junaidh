"use client"

import { Menu, X } from "lucide-react"
import { useState } from "react"
import { nav, profile } from "@/data/profile"

export function Brand() {
  return <a href="/#home" className="brand" aria-label={profile.name + " home"}>
    <span className="monogram" aria-hidden="true">{profile.initials}</span>
    <span>{profile.wordmark}</span>
  </a>
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="shell site-header" onKeyDown={event => {
    if (event.key === "Escape" && open) {
      setOpen(false)
      document.getElementById("menu-toggle")?.focus()
    }
  }}>
    <Brand />
    <button id="menu-toggle" type="button" className="menu-toggle icon-button" aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
      {open ? <X size={21} /> : <Menu size={21} />}
    </button>
    <nav className={open ? "site-nav is-open" : "site-nav"} id="site-nav" aria-label="Main">
      {nav.map(([label, href]) => <a key={href} href={"/" + href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="button button-primary header-cta" href="/#contact">Let&apos;s talk</a>
  </header>
}
