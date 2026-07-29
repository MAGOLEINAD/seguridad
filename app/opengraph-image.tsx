import { ImageResponse } from "next/og";
import { empresa } from "@/lib/constants";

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
          padding: "80px",
          backgroundColor: "#0b1b33",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(245,166,35,0.35), transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#f5a623",
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          <span>Romeo Seguridad</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 64,
            fontWeight: 800,
            color: "#ffffff",
            maxWidth: 900,
          }}
        >
          {empresa.eslogan}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 28,
            color: "rgba(255,255,255,0.75)",
            maxWidth: 820,
          }}
        >
          Cámaras, alarmas, control de accesos y más en Buenos Aires
        </div>
      </div>
    ),
    { ...size }
  );
}
