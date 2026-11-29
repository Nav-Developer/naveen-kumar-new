import { ImageResponse } from "next/og";

export const alt =
  "Naveen Kumar — Freelance Full Stack Developer & Web Services in Coimbatore, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SERVICES_HIGHLIGHTS = [
  "Full Stack Development",
  "React & Next.js",
  "NestJS REST APIs",
  "UI & Landing Pages",
  "Portfolio Websites",
  "Digital Invitations",
];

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
          padding: "56px 64px",
          background: "#08080a",
          color: "#f5f5f4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                background: "#f5f5f4",
                color: "#08080a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "18px",
              }}
            >
              NK
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "20px", fontWeight: 700 }}>
                Naveen Kumar
              </span>
              <span style={{ fontSize: "14px", color: "#a1a1a8" }}>
                naveenkumar.site · Coimbatore, India · Remote
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.16)",
              background: "#111114",
              padding: "10px 18px",
              fontSize: "14px",
              color: "#f5f5f4",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                background: "#10b981",
              }}
            />
            Available for Freelance &amp; Full-Stack Projects
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Full Stack Engineer &amp; Freelance Web Services
          </div>
          <div style={{ fontSize: "24px", color: "#a1a1a8", maxWidth: "900px" }}>
            Building fast web apps, custom React libraries (nk-chatbot), NestJS
            APIs, high-converting landing pages &amp; digital invitations.
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {SERVICES_HIGHLIGHTS.map((item) => (
            <div
              key={item}
              style={{
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.16)",
                background: "#19191d",
                padding: "10px 20px",
                fontSize: "16px",
                color: "#f5f5f4",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
