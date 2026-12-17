import { ImageResponse } from "next/og";
export const alt = "Happy Birthday Mummy, Salma Begum";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#5a1a3a,#26091a 70%)", color: "#ffdcd8" }}>
        <svg width="150" height="135" viewBox="0 0 100 90"><path d="M50 85C10 55 2 35 2 24 2 10 13 2 26 2c10 0 19 6 24 14C55 8 64 2 74 2c13 0 24 8 24 22 0 11-8 31-48 61Z" fill="#e0607e" /></svg>
        <div style={{ fontSize: 96, marginTop: 24, fontWeight: 700, color: "#f6d98a" }}>Happy Birthday, Mummy</div>
        <div style={{ fontSize: 52, marginTop: 12 }}>Salma Begum · 17 December</div>
        <div style={{ fontSize: 30, marginTop: 36, color: "#e0607e", letterSpacing: 2 }}>ENGLISH · اردو · ಕನ್ನಡ</div>
      </div>
    ),
    size,
  );
}
