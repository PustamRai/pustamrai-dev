import { ImageResponse } from "next/og";

export const alt = "Pustam Rai - Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"];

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
          padding: "64px",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            bottom: "24px",
            left: "24px",
            border: "1px solid #262626",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", fontSize: "30px", fontWeight: 700 }}>
            PR<span style={{ color: "#71717a" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: "16px",
              letterSpacing: "4px",
              color: "#a1a1aa",
            }}
          >
            FULL-STACK DEVELOPER
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "112px",
              fontWeight: 700,
              letterSpacing: "-3px",
              lineHeight: 1,
            }}
          >
            Pustam&nbsp;<span style={{ color: "#71717a" }}>Rai</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "28px",
              fontSize: "29px",
              lineHeight: 1.45,
              color: "#d4d4d8",
              maxWidth: "820px",
            }}
          >
            I build fast, accessible web apps with React, Next.js, TypeScript,
            PostgreSQL and the MERN stack.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {stack.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  border: "1px solid #2e2e2e",
                  borderRadius: "999px",
                  padding: "9px 20px",
                  fontFamily: "monospace",
                  fontSize: "16px",
                  letterSpacing: "2px",
                  color: "#a1a1aa",
                }}
              >
                {item.toUpperCase()}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: "18px",
              letterSpacing: "2px",
              color: "#fafafa",
            }}
          >
            pustamrai.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
