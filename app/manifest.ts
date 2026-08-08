import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Flavio Martins | Senior Frontend Engineer",
    short_name: "Flavio Martins",
    description:
      "Senior Frontend Engineer specialized in React, Next.js, TypeScript, GraphQL, AWS, web performance and SEO.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#030712",
    icons: [
      {
        src: "/icon",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
