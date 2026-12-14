import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#0A0A0B",
          color: "#F3EFE7",
          padding: "56px 64px",
          borderTop: "10px solid #FE5000",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Metadata Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(243,239,231,0.16)",
            paddingBottom: "22px",
            fontSize: "20px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#9C968C",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#FE5000",
                color: "#0A0A0B",
                fontWeight: 900,
                fontSize: "18px",
              }}
            >
              BM
            </div>
            <span style={{ color: "#F3EFE7", fontWeight: 700 }}>RYUDAKAI</span>
          </div>
          <span>CALAMA, CHILE · COBRETECH</span>
        </div>

        {/* Center Monumental Statement */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "18px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#FE5000",
              fontWeight: 700,
            }}
          >
            <span>INGENIERÍA EN INFORMÁTICA · FULL-STACK DEVELOPER</span>
          </div>

          <div
            style={{
              fontSize: "82px",
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              color: "#F3EFE7",
            }}
          >
            Benjamín Morales
          </div>

          <div
            style={{
              fontSize: "34px",
              color: "#9C968C",
              maxWidth: "920px",
              lineHeight: 1.3,
            }}
          >
            Sistemas reales desarrollados en equipo: Web, intranets QR, plataformas clínicas y apps multiplataforma.
          </div>
        </div>

        {/* Bottom Shipped Systems Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(243,239,231,0.16)",
            paddingTop: "22px",
            fontSize: "18px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#FE5000", fontWeight: 700 }}>01 COBREWASH</span>
          <span style={{ color: "#F3EFE7" }}>02 CADO</span>
          <span style={{ color: "#F3EFE7" }}>03 NUAMTAX</span>
          <span style={{ color: "#F3EFE7" }}>04 ACG</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
