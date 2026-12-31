import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { profile } from "@/data/profile"

export const alt = "Junaidh Hamsa, Software Engineer | Python & AI"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpenGraphImage() {
  // The link preview renderer cannot read WebP, so this is a PNG copy of the portrait.
  const portrait = await readFile(join(process.cwd(), "public/images/preview-portrait.png"), "base64")
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#edeef1", color: "#151419", border: "20px solid #f4f4f6" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 700, paddingLeft: 70 }}>
        <div style={{ display: "flex", fontWeight: 700, fontSize: 80 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 34, marginTop: 24, color: "#55555b" }}>{profile.title}</div>
      </div>
      <div style={{ display: "flex", flex: 1, alignItems: "flex-end", justifyContent: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={"data:image/png;base64," + portrait} width={456} height={590} />
      </div>
    </div>, size,
  )
}
