const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Flavio Martins",
  alternateName: "Flavio Silva",
  jobTitle: "Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer specialized in React, Next.js, TypeScript, GraphQL, AWS, web performance and SEO.",
  url: "https://flavioms.github.io",
  image: "https://flavioms.github.io/opengraph-image",
  sameAs: ["https://www.linkedin.com/in/flavio-martins/", "https://github.com/flavioms"],
  worksFor: {
    "@type": "Organization",
    name: "Wellhub",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "GraphQL",
    "Node.js",
    "AWS",
    "Web Performance",
    "SEO",
    "Accessibility",
    "Design Systems",
    "Frontend Architecture",
    "Micro-Frontends",
  ],
  knowsLanguage: ["en", "pt-BR"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressCountry: "BR",
  },
};

/** Server-rendered schema.org Person structured data — no client state involved. */
export default function JsonLd() {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
