import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Flavio Martins — Senior Frontend Engineer";

/** Static social-preview card — generated once at build time, no runtime data. */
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
          background: "#030712",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(139,92,246,0.35), transparent 50%), radial-gradient(circle at 82% 80%, rgba(34,211,238,0.35), transparent 50%)",
          color: "#e5e7eb",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#22d3ee",
          }}
        >
          Senior Frontend Engineer
        </div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, marginTop: 20 }}>
          Flavio Martins
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 24, color: "#9ca3af", maxWidth: 920 }}>
          React · Next.js · TypeScript · GraphQL · AWS — performance, SEO &amp; scalable
          architecture
        </div>
      </div>
    ),
    { ...size },
  );
}
