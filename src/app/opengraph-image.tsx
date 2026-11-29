import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Chinmay Anmulwar — Electrical Engineering Student. Projects and research in embedded systems, renewable energy, and applied AI.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#FFFFFF",
        color: "#20201F",
        display: "flex",
        flexDirection: "column",
        padding: "70px 80px",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", fontSize: 23, letterSpacing: 3 }}>
        ELECTRICAL ENGINEERING PORTFOLIO
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 88,
          letterSpacing: -5,
          lineHeight: 1.1,
          marginTop: 58,
        }}
      >
        <span>Chinmay</span>
        <span style={{ color: "#E65D16" }}>Anmulwar.</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 23,
          color: "#66665E",
          marginTop: 38,
        }}
      >
        Embedded systems · Renewable energy · Applied AI
      </div>
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 185,
          width: 220,
          height: 220,
          border: "35px solid #E65D16",
          borderRadius: "50%",
          display: "flex",
          transform: "rotate(-25deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 59,
          top: 165,
          width: 260,
          height: 260,
          border: "7px solid #F5C24C",
          borderRadius: "50%",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 9,
          background: "#E65D16",
          display: "flex",
        }}
      />
    </div>,
    size,
  );
}
