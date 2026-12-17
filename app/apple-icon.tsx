import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#26091a" }}>
        <svg width="120" height="110" viewBox="0 0 100 90"><path d="M50 85C10 55 2 35 2 24 2 10 13 2 26 2c10 0 19 6 24 14C55 8 64 2 74 2c13 0 24 8 24 22 0 11-8 31-48 61Z" fill="#e0607e" /></svg>
      </div>
    ),
    size,
  );
}
