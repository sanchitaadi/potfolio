import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.fullName} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "64px",
          background: "linear-gradient(135deg, #050706 0%, #0A1410 55%, #050706 100%)",
          color: "#F5F7F6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "999px",
              background: "#00E5A0",
            }}
          />
          <span style={{ fontSize: "22px", letterSpacing: "4px", color: "#00E5A0" }}>
            {profile.logo.first}.{profile.logo.second}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "18px",
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            <span>BUILDING</span>
            <span style={{ color: "#00E5A0" }}>DIGITAL</span>
            <span>EXPERIENCES.</span>
          </div>
          <div style={{ fontSize: "28px", color: "#8B9690" }}>
            {`${profile.fullName} — ${profile.role}`}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", color: "#8B9690" }}>
          <span>Next.js • TypeScript • Three.js • GSAP</span>
          <span style={{ color: "#00E5A0" }}>{profile.location}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
