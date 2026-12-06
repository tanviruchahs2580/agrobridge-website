import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AgroBridge — Integrated Agricultural Services & Technology Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card in the 2026-12 brand palette (Latin text only: the
 * edge font set has no Bangla glyphs). */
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
          background: "linear-gradient(135deg, #072a1d 0%, #0a3d2a 55%, #0e5a3c 100%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="84" height="84" viewBox="0 0 48 48">
            <rect width="48" height="48" rx="12" fill="#0e5a3c" stroke="#ffffff" strokeOpacity="0.25" />
            <path d="M9 33 C16 19 32 19 39 33" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M9 33 H39" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M15 33 V39 M24 33 V39 M33 33 V39" stroke="#e4f2e9" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M24 24 V17" stroke="#a9c7a4" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M24 19 C20 19 17.5 16.5 17.5 13 C21 13 23.5 15.5 24 19 Z" fill="#a9c7a4" />
            <path d="M24 19 C28 19 30.5 16.5 30.5 13 C27 13 24.5 15.5 24 19 Z" fill="#d9a93f" />
          </svg>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 700, color: "#ffffff", letterSpacing: -1 }}>
            Agro<span style={{ color: "#a9c7a4" }}>Bridge</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#d9a93f", textTransform: "uppercase" }}>
            Integrated agricultural services &amp; technology
          </div>
          <div style={{ marginTop: 22, fontSize: 56, lineHeight: 1.15, fontWeight: 700, color: "#ffffff", maxWidth: 980 }}>
            Every farming need, in one integrated service system.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "rgba(255,255,255,0.75)" }}>
          Service centres in Rajshahi · Built to scale across Bangladesh
        </div>
      </div>
    ),
    { ...size },
  );
}
