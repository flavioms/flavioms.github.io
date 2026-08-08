import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./_components/providers";
import JsonLd from "./_components/json-ld";
import { itYears } from "./_lib/experience";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://flavioms.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Flavio Martins | Senior Frontend Engineer",
    template: "%s | Flavio Martins",
  },
  description: `Senior Frontend Engineer with ${itYears}+ years in IT, specialized in React, Next.js, TypeScript, GraphQL, AWS, web performance, and SEO. Desenvolvedor Frontend Sênior — React, Next.js, TypeScript.`,
  keywords: [
    "Flavio Martins",
    "Senior Frontend Engineer",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "JavaScript Engineer",
    "GraphQL",
    "Node.js",
    "AWS",
    "Web Performance",
    "Core Web Vitals",
    "SEO Optimization",
    "Frontend Architecture",
    "Design Systems",
    "Micro-Frontends",
    "Accessibility",
    "a11y",
    "Desenvolvedor Frontend Sênior",
    "Engenheiro de Software",
    "Especialista React",
    "Desenvolvedor React",
    "Desenvolvedor Next.js",
  ],
  authors: [{ name: "Flavio Martins", url: siteUrl }],
  creator: "Flavio Martins",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Flavio Martins",
    title: "Flavio Martins | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer specialized in React, Next.js, TypeScript, GraphQL, AWS, web performance and SEO.",
    locale: "en_US",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flavio Martins | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer specialized in React, Next.js, TypeScript, GraphQL, AWS, web performance and SEO.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd />
        <Providers>{children}</Providers>
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
