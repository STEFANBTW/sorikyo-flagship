import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "SoriKyo Systems"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(to bottom right, #000000, #111111)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 120,
            height: 120,
            background: "linear-gradient(to bottom right, #f97316, #dc2626)",
            borderRadius: "50%",
            marginBottom: 40,
          }}
        >
          <span style={{ fontSize: 60, color: "white", fontWeight: "bold" }}>S</span>
        </div>
        
        <h1
          style={{
            fontSize: 72,
            color: "white",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            marginBottom: 20,
            textAlign: "center",
          }}
        >
          SoriKyo Systems
        </h1>
        
        <p
          style={{
            fontSize: 32,
            color: "#a1a1aa",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          Engineering the Top 1% of the Web. Ultra-premium web design agency in Nigeria.
        </p>
      </div>
    ),
    {
      ...size,
    }
  )
}
