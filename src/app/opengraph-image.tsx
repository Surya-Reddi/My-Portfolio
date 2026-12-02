import { ImageResponse } from "next/og";
import { site, hero } from "@/lib/content";

export const alt = `${site.name}: ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#023047",
          color: "#fff",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#8ecae6" }}>
          {site.role} at Axtria
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600, color: "#8ecae6", marginTop: 24, maxWidth: 980 }}>
            {hero.headline}
          </div>
        </div>
        <div style={{ display: "flex", width: "100%", height: 16 }}>
          <div style={{ flex: 1, background: "#8ecae6" }} />
          <div style={{ flex: 1, background: "#219ebc" }} />
          <div style={{ flex: 1, background: "#ffb703" }} />
          <div style={{ flex: 1, background: "#fb8500" }} />
        </div>
      </div>
    ),
    size,
  );
}
