import { ImageResponse } from "next/og";
import { site } from "@/content";

// SNS 共有時の画像。日本語フォントの読み込みを避けるため英字のみで構成する
export const dynamic = "force-static";
export const alt = `${site.name} | ${site.business}`;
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
          justifyContent: "center",
          padding: "0 96px",
          background: "radial-gradient(circle at 85% 10%, #2a2550 0%, #070b16 55%)",
          color: "#e8edf7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#8fd3ff", letterSpacing: 6 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#8fd3ff" }} />
          {site.business.toUpperCase()}
        </div>
        <div style={{ marginTop: 28, fontSize: 120, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
        <div style={{ marginTop: 20, fontSize: 36, color: "#94a3c4" }}>App Development / AWS / IT Consulting</div>
      </div>
    ),
    size,
  );
}
