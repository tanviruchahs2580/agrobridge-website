import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "AgroBridge — Integrated Agricultural Services & Technology Platform";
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
          justifyContent: "center",
          background: "linear-gradient(135deg, #14532D 0%, #166534 55%, #1B4332 100%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="88" height="88" viewBox="0 0 48 48">
            <rect width="48" height="48" rx="12" fill="#FFFFFF" fillOpacity="0.14" />
            <path
              d="M9 33 C16 19 32 19 39 33"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path d="M9 33 H39" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <path
              d="M15 33 V39 M24 33 V39 M33 33 V39"
              stroke="#DCFCE7"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M24 24 V17" stroke="#A3B18A" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M24 19 C20 19 17.5 16.5 17.5 13 C21 13 23.5 15.5 24 19 Z"
              fill="#A3B18A"
            />
            <path
              d="M24 19 C28 19 30.5 16.5 30.5 13 C27 13 24.5 15.5 24 19 Z"
              fill="#FFFFFF"
            />
          </svg>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#FFFFFF", letterSpacing: -1 }}>
            AgroBridge
          </div>
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 34,
            lineHeight: 1.35,
            color: "#DCFCE7",
            maxWidth: 900,
          }}
        >
          Integrated Agricultural Services &amp; Technology Platform
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 24,
            color: "#A3B18A",
          }}
        >
          Puthia-focused operations · Bangladesh
        </div>
      </div>
    ),
    { ...size },
  );
}
