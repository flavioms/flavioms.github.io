import { Hero, About, Articles, Contact, Experience, Footer, Projects, Skills } from "./_components";
import { itYears } from "./_lib/experience";

export const metadata = {
  title: "Flavio Martins | Senior Frontend Engineer | React | Next.js | TypeScript",
  description: `Senior Frontend Engineer with ${itYears}+ years in IT, specialized in React, Next.js, TypeScript, GraphQL, AWS, performance optimization, SEO, and scalable web applications. Desenvolvedor Frontend Sênior — portfólio, experiência e cases.`,
  keywords: [
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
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
    "SSR",
    "SSG",
    "JavaScript Engineer",
    "Desenvolvedor Frontend Sênior",
    "Desenvolvedor React",
    "Desenvolvedor Next.js",
    "Engenheiro de Software",
    "Especialista em Performance Web",
    "Arquitetura Frontend",
  ],
};

export default function Home() {
  return (
    <main id="top" className="bg-gray-950 text-gray-200">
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
