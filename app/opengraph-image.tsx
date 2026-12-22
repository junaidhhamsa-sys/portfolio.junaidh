import { ImageResponse } from "next/og"
import { profile } from "@/data/profile"

export const alt = "Junaidh Hamsa, AI/ML Engineer & Software Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#edeef1", color: "#151419", padding: "86px", border: "28px solid #f4f4f6" }}>
      <div style={{ display: "flex", fontSize: 32, marginBottom: 60, color: "#55555b" }}>JH</div>
      <div style={{ display: "flex", fontWeight: 700, fontSize: 92 }}>{profile.name}</div>
      <div style={{ display: "flex", fontSize: 38, marginTop: 24, color: "#55555b" }}>{profile.title}</div>
    </div>, size,
  )
}
