import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.role}`;

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAF7",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "14px", height: "14px", borderRadius: "9999px", background: "#FF5C00" }} />
          <span style={{ fontSize: "22px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6F6F6A" }}>
            {site.availability}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "96px", fontWeight: 800, letterSpacing: "-0.04em", color: "#141414", lineHeight: 1 }}>
            {site.name}
          </span>
          <span style={{ fontSize: "40px", fontWeight: 700, color: "#FF5C00", marginTop: "16px" }}>
            {site.role}
          </span>
        </div>
        <span style={{ fontSize: "24px", color: "#6F6F6A", maxWidth: "800px", lineHeight: 1.4 }}>
          {site.heroLine}
        </span>
      </div>
    ),
    size,
  );
}
