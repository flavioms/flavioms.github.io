import { Hero, About, Articles, Contact, Experience, Footer, Projects, Skills } from "./_components";

export const metadata = {
  title: "Flavio Martins | Senior Frontend Engineer | React | Next.js | TypeScript",
  description:
    "Senior Frontend Engineer with 12+ years in IT, specialized in React, Next.js, TypeScript, performance optimization, SEO, and scalable web applications. Portfolio, experience, and case studies.",
  keywords: [
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Web Performance",
    "SEO Optimization",
    "Frontend Architecture",
    "Design Systems",
    "JavaScript Engineer",
  ],
};

export default function Home() {
  return (
    <main className="bg-gray-950 text-gray-200">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Articles />
      <Contact />
      <Footer />
    </main>
  );
}
