import { contactConfigured } from "@/data/contact"

const limits = { name: 100, email: 254, subject: 140, message: 4000 } as const
type Field = keyof typeof limits

export async function POST(request: Request) {
  if (!contactConfigured()) {
    return Response.json({ message: "Email delivery has not been configured yet." }, { status: 503 })
  }

  const contentType = request.headers.get("content-type") ?? ""
  if (!contentType.startsWith("application/json")) {
    return Response.json({ message: "Use the contact form to send your message." }, { status: 415 })
  }
  if (Number(request.headers.get("content-length")) > 24_000) {
    return Response.json({ message: "Your message is too long." }, { status: 413 })
  }

  const raw: unknown = await request.json().catch(() => null)
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return Response.json({ message: "Check your contact details and try again." }, { status: 400 })
  }

  const data = raw as Record<string, unknown>
  const read = (field: Field) => typeof data[field] === "string" ? data[field].trim() : ""
  const name = read("name")
  const email = read("email")
  const subject = read("subject")
  const message = read("message")
  if (Object.keys(limits).some(key => {
    const field = key as Field
    const value = read(field)
    return value.length < 1 || value.length > limits[field]
  }) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Enter a valid email and complete all fields." }, { status: 400 })
  }

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: "Portfolio: " + subject.replace(/[\r\n]+/g, " "),
        text: ["From: " + name, "Email: " + email, "", message].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (result.ok) return Response.json({ message: "Your message was accepted for delivery." })
  } catch {
    // Preserve the form contents when the provider cannot be reached.
  }
  return Response.json({ message: "Your message could not be sent. Please try again later." }, { status: 502 })
}
