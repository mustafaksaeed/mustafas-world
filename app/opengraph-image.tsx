import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "mustafas.world — a personal log"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f4f9ff",
          color: "#1c2430",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#5e564c",
          }}
        >
          Phone flips and side hustles
        </div>
        <div style={{ display: "flex", fontSize: 92, letterSpacing: -2 }}>
          mustafas
          <span style={{ color: "#ff5a45", fontStyle: "italic" }}>.world</span>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#5e564c" }}>
          Phones, hustles, and what I learned doing them.
        </div>
      </div>
    ),
    { ...size },
  )
}
