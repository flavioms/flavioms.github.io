import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Static "FM" monogram favicon — generated once at build time, no runtime data. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #8b5cf6, #22d3ee)",
          borderRadius: 14,
          color: "#030712",
          fontSize: 32,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        FM
      </div>
    ),
    { ...size },
  );
}
