import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "QRex — nieznikające kody QR dla małych firm";
export const size = {
  width: 1200,
  height: 630,
};

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, rgba(240,253,250,1) 0%, rgba(255,255,255,1) 45%, rgba(204,251,241,1) 100%)",
          padding: "64px",
          color: "#0f172a",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div style={{ maxWidth: "760px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "inline-flex",
              width: "84px",
              height: "84px",
              borderRadius: "24px",
              alignItems: "center",
              justifyContent: "center",
              background: "#0f766e",
              color: "white",
              fontSize: "42px",
              fontWeight: 700,
            }}
          >
            QR
          </div>
          <div style={{ fontSize: "74px", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.05em" }}>
            QR-y, które nie znikają.
          </div>
          <div style={{ fontSize: "30px", lineHeight: 1.4, color: "#334155" }}>
            Prosty system do trwałych kodów QR, krótkich linków i mierzenia skuteczności materiałów offline.
          </div>
        </div>
        <div
          style={{
            width: "280px",
            height: "280px",
            borderRadius: "32px",
            border: "1px solid rgba(15,118,110,0.18)",
            background:
              "radial-gradient(circle at 30% 30%, rgba(15,118,110,0.12), transparent 30%), linear-gradient(180deg, rgba(255,255,255,0.9), rgba(240,253,250,1))",
          }}
        />
      </div>
    ),
    size,
  );
}
