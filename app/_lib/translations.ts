import { itYears, frontendYears } from "./experience";

export type Language = "en" | "pt";

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectEntry {
  title: string;
  description: string;
  bullets: string[];
}

const en = {
  meta: {
    languageLabel: "EN",
    switchTo: "Mudar para Português",
  },
  nav: {
    links: [
      { id: "about", label: "About" },
      { id: "skills", label: "Skills" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "articles", label: "Articles" },
      { id: "contact", label: "Contact" },
    ],
    cta: "Let's talk",
  },
  hero: {
    eyebrow: "Senior Frontend Engineer",
    name: "Flavio Martins",
    tagline:
      "I build scalable, high-performance web applications using React, Next.js, and TypeScript, with a strong focus on SEO, performance optimization, and conversion.",
    subtext:
      `${itYears}+ years in IT • ${frontendYears}+ years in frontend engineering • Experience with global platforms, design systems, and high-impact digital products.`,
    ctaLinkedin: "Connect on LinkedIn",
    ctaGithub: "View GitHub",
    scrollHint: "Scroll",
  },
  about: {
    heading: "About Me",
    paragraphs: [
      `I'm a Senior Frontend Engineer with over ${itYears} years of experience in technology and more than ${frontendYears} years focused on modern frontend development. I specialize in building scalable and high-performance web applications using React, Next.js, and TypeScript.`,
      "My work is centered around delivering real business impact through performance optimization, SEO strategies, and conversion-focused interfaces. I focus on creating fast, accessible (a11y), and reliable applications that provide excellent user experiences across devices.",
      "I have strong experience with frontend architecture, including design systems, component-driven development, micro-frontends, SSR/SSG strategies, and integration with APIs and analytics platforms.",
    ],
  },
  skills: {
    heading: "Skills & Technologies",
    intro:
      "Strong expertise in the modern frontend stack, performance optimization, scalable architecture, testing, and observability.",
  },
  experience: {
    heading: "Professional Experience",
    intro: `${itYears} years in IT, from ERP customization to senior frontend architecture at global platforms.`,
    roles: [
      {
        company: "Wellhub (Gympass)",
        role: "Senior Software Engineer",
        period: "Oct 2023 — Present",
        location: "São Paulo, Brazil",
        description:
          "Focused on frontend development and web performance in the Website/Martech and SMB teams. Designed frontend architecture for self-checkout and scheduling flows, and improved SEO, accessibility, and internationalization across Wellhub's multi-country presence.",
        bullets: [
          "+35% MQL conversion through strategic A/B testing",
          "High-availability lead qualification pipelines integrated with marketing and sales",
          "Stronger platform observability and faster issue detection",
        ],
        tags: ["React", "Next.js", "TypeScript", "GraphQL", "AWS", "Terraform", "Kafka", "Redis"],
      },
      {
        company: "Invillia — Wellhub",
        role: "Software Engineer → Senior Software Engineer",
        period: "Jun 2022 — Oct 2023",
        location: "São Paulo, Brazil",
        description:
          "Assigned to the Wellhub client on the Website/Martech team. Developed and customized a headless CMS (Strapi), implemented a GraphQL BFF, and integrated analytics and tracking tools to optimize campaign performance.",
        bullets: [
          "Built a form handler component powering dozens of campaign pages",
          "A/B testing with Optimizely and observability with Datadog",
          "SEO and performance gains via Next.js SSG/SSR",
        ],
        tags: ["React", "Next.js", "GraphQL", "Strapi", "AWS", "Docker", "Cypress", "Jest"],
      },
      {
        company: "Questrade Financial Group",
        role: "Software Engineer",
        period: "Feb 2021 — Jun 2022",
        location: "North York, Ontario, Canada",
        description:
          "Worked on large-scale web platforms focused on frontend architecture, performance, and scalability. Implemented micro-frontend strategies and component-driven design systems, and contributed to modernizing Questrade's mortgage calculator platform.",
        bullets: [
          "Micro-frontend architecture across multiple business areas",
          "Improved state management with Redux and MobX",
          "Supported migration to TypeScript and NestJS",
        ],
        tags: ["React", "Redux", "MobX", "TypeScript", "NestJS"],
      },
      {
        company: "Lead Up Digital",
        role: "Junior Software Engineer",
        period: "Jun 2020 — Feb 2021",
        location: "Rio de Janeiro, Brazil",
        description:
          "Worked on diverse freelance projects across education, healthcare, delivery, and food services, collaborating directly with stakeholders to gather requirements and deliver in fast-paced environments.",
        bullets: [
          "Built applications with React, Node.js, Express, and PostgreSQL",
          "Integrated payment systems and Google Maps APIs",
        ],
        tags: ["React", "Node.js", "Express", "PostgreSQL", "REST"],
      },
      {
        company: "Ormec Engenharia",
        role: "Systems Analyst",
        period: "Jul 2013 — Jun 2020",
        location: "Volta Redonda, Rio de Janeiro",
        description:
          "Started as an IT intern and grew into a systems analyst over 7 years, supporting and customizing the TOTVS Protheus ERP. Discovered a passion for software development while writing ADVPL customizations — the foundation of my engineering career.",
        bullets: [
          "7 years of continuous growth across Purchasing, Finance, HR, and more",
          "Built the ERP foundations and soft skills that fueled the transition into modern software engineering",
        ],
        tags: ["ERP", "ADVPL", "Systems Analysis"],
      },
    ] satisfies ExperienceEntry[],
  },
  projects: {
    heading: "Projects & Case Studies",
    intro:
      "A selection of projects demonstrating expertise in frontend architecture, performance optimization, SEO strategies, and measurable business impact.",
    items: [
      {
        title: "Lead Qualification Funnel",
        description:
          "High-performance acquisition funnel built with Next.js using SSR and SSG strategies, focused on SEO, conversion optimization, and analytics tracking.",
        bullets: [
          "+35% increase in conversion rate",
          "Integrated with analytics (Segment, Amplitude)",
          "A/B testing with measurable impact",
          "Optimized Core Web Vitals",
        ],
      },
      {
        title: "Scalable Design System",
        description:
          "Component-driven design system used across multiple products, enabling faster development, consistency, and scalability.",
        bullets: [
          "Reusable UI components",
          "Integrated with Tailwind and CSS-in-JS",
          "Reduced development time across teams",
          "Improved UI consistency",
        ],
      },
      {
        title: "Frontend Performance Optimization",
        description:
          "Performance-focused improvements in large-scale applications, targeting loading time, rendering efficiency, and SEO ranking.",
        bullets: [
          "Reduced page load time significantly",
          "Improved Lighthouse scores",
          "Optimized bundle size and code splitting",
          "Enhanced user experience and retention",
        ],
      },
      {
        title: "Micro-Frontend Architecture",
        description:
          "Implementation of scalable micro-frontend architecture in enterprise environments, improving modularity and team autonomy.",
        bullets: [
          "Independent deployable modules",
          "Improved scalability and maintainability",
          "Better team collaboration",
          "Reduced coupling between systems",
        ],
      },
    ] satisfies ProjectEntry[],
  },
  articles: {
    heading: "Articles & Technical Insights",
    intro:
      "I write about frontend engineering, performance optimization, modern tooling, and scalable architecture. My articles focus on real-world problems and practical solutions used in production environments.",
  },
  contact: {
    heading: "Contact",
    intro:
      "Feel free to reach out for discussions about frontend engineering, performance optimization, or building scalable web applications.",
    email: "Email",
    phone: "Phone",
    whatsapp: "Chat on WhatsApp",
  },
  footer: {
    rights: "Senior Frontend Engineer",
    backToTop: "Back to top",
  },
};

const pt: typeof en = {
  meta: {
    languageLabel: "PT",
    switchTo: "Switch to English",
  },
  nav: {
    links: [
      { id: "about", label: "Sobre" },
      { id: "skills", label: "Skills" },
      { id: "experience", label: "Experiência" },
      { id: "projects", label: "Projetos" },
      { id: "articles", label: "Artigos" },
      { id: "contact", label: "Contato" },
    ],
    cta: "Vamos conversar",
  },
  hero: {
    eyebrow: "Desenvolvedor Frontend Sênior",
    name: "Flavio Martins",
    tagline:
      "Construo aplicações web escaláveis e de alta performance usando React, Next.js e TypeScript, com forte foco em SEO, otimização de performance e conversão.",
    subtext:
      `${itYears}+ anos em TI • ${frontendYears}+ anos em engenharia frontend • Experiência com plataformas globais, design systems e produtos digitais de alto impacto.`,
    ctaLinkedin: "Conectar no LinkedIn",
    ctaGithub: "Ver GitHub",
    scrollHint: "Rolar",
  },
  about: {
    heading: "Sobre Mim",
    paragraphs: [
      `Sou Desenvolvedor Frontend Sênior com mais de ${itYears} anos de experiência em tecnologia e mais de ${frontendYears} anos focado em desenvolvimento frontend moderno. Especializado em construir aplicações web escaláveis e de alta performance usando React, Next.js e TypeScript.`,
      "Meu trabalho é centrado em gerar impacto real de negócio através de otimização de performance, estratégias de SEO e interfaces focadas em conversão. Foco em criar aplicações rápidas, acessíveis (a11y) e confiáveis, com excelente experiência em qualquer dispositivo.",
      "Tenho forte experiência em arquitetura frontend, incluindo design systems, desenvolvimento orientado a componentes, micro-frontends, estratégias de SSR/SSG e integração com APIs e plataformas de analytics.",
    ],
  },
  skills: {
    heading: "Skills & Tecnologias",
    intro:
      "Forte domínio do stack frontend moderno, otimização de performance, arquitetura escalável, testes e observabilidade.",
  },
  experience: {
    heading: "Experiência Profissional",
    intro: `${itYears} anos em TI, da customização de ERP à arquitetura frontend sênior em plataformas globais.`,
    roles: [
      {
        company: "Wellhub (Gympass)",
        role: "Engenheiro de Software Sênior",
        period: "Out 2023 — Presente",
        location: "São Paulo, Brasil",
        description:
          "Foco em desenvolvimento frontend e performance web nos times de Website/Martech e SMB. Desenhei a arquitetura frontend para fluxos de self-checkout e agendamento, além de melhorar SEO, acessibilidade e internacionalização na presença multi-país da Wellhub.",
        bullets: [
          "+35% de conversão em MQL através de testes A/B estratégicos",
          "Pipelines de qualificação de leads de alta disponibilidade integrados a marketing e vendas",
          "Maior observabilidade da plataforma e detecção mais rápida de problemas",
        ],
        tags: ["React", "Next.js", "TypeScript", "GraphQL", "AWS", "Terraform", "Kafka", "Redis"],
      },
      {
        company: "Invillia — Wellhub",
        role: "Engenheiro de Software → Engenheiro de Software Sênior",
        period: "Jun 2022 — Out 2023",
        location: "São Paulo, Brasil",
        description:
          "Alocado no cliente Wellhub, no time de Website/Martech. Desenvolvi e customizei um CMS headless (Strapi), implementei um BFF em GraphQL e integrei ferramentas de analytics e tracking para otimizar performance de campanhas.",
        bullets: [
          "Criei um form handler que hoje alimenta dezenas de páginas de campanha",
          "Testes A/B com Optimizely e observabilidade com Datadog",
          "Ganhos de SEO e performance via SSG/SSR no Next.js",
        ],
        tags: ["React", "Next.js", "GraphQL", "Strapi", "AWS", "Docker", "Cypress", "Jest"],
      },
      {
        company: "Questrade Financial Group",
        role: "Engenheiro de Software",
        period: "Fev 2021 — Jun 2022",
        location: "North York, Ontário, Canadá",
        description:
          "Atuei em plataformas web de grande escala com foco em arquitetura frontend, performance e escalabilidade. Implementei estratégias de micro-frontends e design systems orientados a componentes, além de contribuir para a modernização da calculadora de hipotecas da Questrade.",
        bullets: [
          "Arquitetura de micro-frontends em múltiplas áreas de negócio",
          "Melhoria no gerenciamento de estado com Redux e MobX",
          "Apoio na migração para TypeScript e NestJS",
        ],
        tags: ["React", "Redux", "MobX", "TypeScript", "NestJS"],
      },
      {
        company: "Lead Up Digital",
        role: "Engenheiro de Software Júnior",
        period: "Jun 2020 — Fev 2021",
        location: "Rio de Janeiro, Brasil",
        description:
          "Atuei em projetos freelance diversos nas áreas de educação, saúde, delivery e alimentação, colaborando diretamente com stakeholders para levantar requisitos e entregar em ambientes de ritmo acelerado.",
        bullets: [
          "Construí aplicações com React, Node.js, Express e PostgreSQL",
          "Integrei sistemas de pagamento e APIs do Google Maps",
        ],
        tags: ["React", "Node.js", "Express", "PostgreSQL", "REST"],
      },
      {
        company: "Ormec Engenharia",
        role: "Analista de Sistemas",
        period: "Jul 2013 — Jun 2020",
        location: "Volta Redonda, Rio de Janeiro",
        description:
          "Comecei como estagiário de TI e cresci até analista de sistemas ao longo de 7 anos, dando suporte e customizando o ERP TOTVS Protheus. Descobri minha paixão por desenvolvimento de software criando customizações em ADVPL — a base da minha carreira em engenharia.",
        bullets: [
          "7 anos de crescimento contínuo em Compras, Financeiro, RH e mais",
          "Construí a base técnica e as soft skills que impulsionaram minha transição para engenharia de software moderna",
        ],
        tags: ["ERP", "ADVPL", "Análise de Sistemas"],
      },
    ] satisfies ExperienceEntry[],
  },
  projects: {
    heading: "Projetos & Estudos de Caso",
    intro:
      "Uma seleção de projetos que demonstram expertise em arquitetura frontend, otimização de performance, estratégias de SEO e impacto de negócio mensurável.",
    items: [
      {
        title: "Funil de Qualificação de Leads",
        description:
          "Funil de aquisição de alta performance construído com Next.js usando estratégias de SSR e SSG, com foco em SEO, otimização de conversão e tracking de analytics.",
        bullets: [
          "+35% de aumento na taxa de conversão",
          "Integrado com analytics (Segment, Amplitude)",
          "Testes A/B com impacto mensurável",
          "Core Web Vitals otimizados",
        ],
      },
      {
        title: "Design System Escalável",
        description:
          "Design system orientado a componentes usado em múltiplos produtos, permitindo desenvolvimento mais rápido, consistência e escalabilidade.",
        bullets: [
          "Componentes de UI reutilizáveis",
          "Integrado com Tailwind e CSS-in-JS",
          "Redução do tempo de desenvolvimento entre times",
          "Consistência de UI aprimorada",
        ],
      },
      {
        title: "Otimização de Performance Frontend",
        description:
          "Melhorias focadas em performance em aplicações de grande escala, visando tempo de carregamento, eficiência de renderização e ranking de SEO.",
        bullets: [
          "Redução significativa no tempo de carregamento",
          "Melhoria nos scores do Lighthouse",
          "Otimização de bundle size e code splitting",
          "Experiência e retenção de usuário aprimoradas",
        ],
      },
      {
        title: "Arquitetura de Micro-Frontends",
        description:
          "Implementação de arquitetura de micro-frontends escalável em ambientes enterprise, melhorando modularidade e autonomia dos times.",
        bullets: [
          "Módulos com deploy independente",
          "Escalabilidade e manutenibilidade aprimoradas",
          "Melhor colaboração entre times",
          "Redução de acoplamento entre sistemas",
        ],
      },
    ] satisfies ProjectEntry[],
  },
  articles: {
    heading: "Artigos & Insights Técnicos",
    intro:
      "Escrevo sobre engenharia frontend, otimização de performance, ferramentas modernas e arquitetura escalável. Meus artigos focam em problemas reais e soluções práticas usadas em produção.",
  },
  contact: {
    heading: "Contato",
    intro:
      "Fique à vontade para entrar em contato para falar sobre engenharia frontend, otimização de performance ou construção de aplicações web escaláveis.",
    email: "Email",
    phone: "Telefone",
    whatsapp: "Conversar no WhatsApp",
  },
  footer: {
    rights: "Desenvolvedor Frontend Sênior",
    backToTop: "Voltar ao topo",
  },
};

export const translations: Record<Language, typeof en> = { en, pt };
