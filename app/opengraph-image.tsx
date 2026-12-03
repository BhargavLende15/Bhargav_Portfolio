import { ImageResponse } from "next/og";
import { personal } from "@/data/personal";

export const alt = personal.seo.title;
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
          justifyContent: "space-between",
          background: "#08090B",
          color: "#E9EBE6",
          padding: "72px",
        }}
      >
        <div style={{ color: "#C5F36B", fontSize: 22, letterSpacing: 4 }}>PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 84, letterSpacing: -3, lineHeight: 0.95 }}>{personal.name}</div>
          <div style={{ color: "#A4A7AE", fontSize: 28 }}>{personal.role}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
