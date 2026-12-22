"use client"

import { useState, type FormEvent } from "react"

export function ContactForm({ configured }: { configured: boolean }) {
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState("")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!configured || sending) return
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    setSending(true)
    setNotice("")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      })
      const result = await response.json() as { message?: string }
      setNotice(result.message ?? "The email service returned an unexpected response.")
      if (response.ok) form.reset()
    } catch {
      setNotice("Your message could not be sent. Please try again.")
    } finally {
      setSending(false)
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row">
      <label>Name<input required name="name" autoComplete="name" maxLength={100} /></label>
      <label>Email<input required name="email" type="email" autoComplete="email" maxLength={254} /></label>
    </div>
    <label>Subject<input required name="subject" maxLength={140} /></label>
    <label>Message<textarea required name="message" rows={5} maxLength={4000} /></label>
    <div className="form-actions">
      <button className="button button-primary" type="submit" disabled={!configured || sending}
        aria-describedby={configured ? undefined : "contact-status"}>
        {sending ? "Sending…" : "Send Message"}
      </button>
      {!configured && <p id="contact-status">Email delivery requires configuration.</p>}
      <p role="status">{notice}</p>
    </div>
  </form>
}
