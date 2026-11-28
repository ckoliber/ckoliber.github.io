import { ImageResponse } from "next/og";

import { site } from "../site";

export const dynamic = "force-static";

// Link preview image (/og.png), rendered at build time in the site's colours
export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        background: "#000308",
        border: "2px solid #00c4d4",
        color: "#e9f3fa",
        fontFamily: "monospace",
      }}
    >
      <div style={{ fontSize: 26, letterSpacing: 8, color: "#00c4d4" }}>{"// SYSTEM ONLINE"}</div>
      <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: 6, textShadow: "0 0 24px #00c4d4" }}>{site.name.toUpperCase()}</div>
      <div style={{ fontSize: 32, opacity: 0.8 }}>Senior DevOps Engineer</div>
      <div style={{ fontSize: 24, letterSpacing: 4, color: "#00c4d4" }}>{site.url.replace("https://", "")}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
