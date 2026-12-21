import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const dynamic = "force-static";
export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0f1b2d", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 80, height: 80, borderRadius: 40, background: "#f28c28" }} />
          <div style={{ fontSize: 56, letterSpacing: 6 }}>KAMLA</div>
        </div>
        <div style={{ fontSize: 68, marginTop: 56, maxWidth: 900 }}>{site.tagline}</div>
        <div style={{ fontSize: 30, marginTop: 28, color: "#2fbf85" }}>A multi-service digital ecosystem for Bangladesh</div>
      </div>
    ),
    size,
  );
}
