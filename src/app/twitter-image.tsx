import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — A botanical design studio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { bg, ink, inkMuted } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "70px 80px",
          color: ink,
          fontFamily: "serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: -120, right: -100, width: 380, height: 380, background: "#F0CFD7", borderRadius: "64% 36% 60% 40% / 50% 60% 40% 50%", opacity: 0.7 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: inkMuted, fontSize: 18, letterSpacing: "0.28em", textTransform: "uppercase", fontFamily: "sans-serif" }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="#D67F95">
            <path d="M12 1.5c-3.4 2.6-6 6.4-6 10.6 0 4.1 2.7 7.4 6 8.4 3.3-1 6-4.3 6-8.4 0-4.2-2.6-8-6-10.6z" />
          </svg>
          {business.name}
        </div>
        <div style={{ marginTop: "auto", marginBottom: "auto", fontSize: 92, lineHeight: 1.0, fontStyle: "italic", color: ink, fontWeight: 500, display: "flex", flexDirection: "column" }}>
          <span>Slow weddings.</span>
          <span style={{ color: "#B0596F" }}>Long-table dinners.</span>
          <span>A standing letter.</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", color: inkMuted, fontSize: 18, fontFamily: "sans-serif" }}>
          <span>{new URL(business.url).hostname}</span>
          <span style={{ color: "#B0596F", letterSpacing: "0.25em", textTransform: "uppercase", fontSize: 14 }}>
            San Francisco
          </span>
        </div>
      </div>
    ),
    size
  );
}
