import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const alt = SITE.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F6F8FC",
          color: "#0B1020",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#4A5670" }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: "#23C8B5",
            }}
          />
          usman.rayneops.dev
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1.5 }}>
            {SITE.name}
          </div>
          <div style={{ fontSize: 34, color: "#2563EB", fontWeight: 600 }}>
            Agentic AI &amp; Autonomous Systems Engineer
          </div>
          <div style={{ fontSize: 26, color: "#4A5670" }}>
            Founder of RayneOps · Mechatronics Engineering · Robotics · CAD
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
