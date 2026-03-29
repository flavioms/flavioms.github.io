import React from 'react';

const Experience: React.FC = () => {
  return <section className="py-20 px-6 max-w-5xl mx-auto">
    <h2 className="text-3xl font-semibold mb-8">Professional Experience</h2>

    <div className="space-y-10 text-gray-400">
      <div>
        <h3 className="text-xl font-bold text-white">
          Senior Software Engineer – Wellhub
        </h3>
        <p className="text-sm">2023 – Present</p>

        <p className="mt-3 leading-relaxed">
          Working on high-impact frontend initiatives focused on
          performance, SEO, and conversion optimization. Responsible for
          building scalable architectures for marketing platforms,
          self-service funnels, and lead qualification systems.
        </p>

        <ul className="mt-3 list-disc list-inside">
          <li>+35% increase in conversion through A/B testing</li>
          <li>SSR/SSG optimization with Next.js</li>
          <li>Design system and reusable components</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-bold text-white">
          Software Engineer – Questrade
        </h3>
        <p className="text-sm">2021 – 2022</p>

        <p className="mt-3 leading-relaxed">
          Contributed to large-scale financial platforms focusing on
          performance, scalability, and frontend architecture.
        </p>

        <ul className="mt-3 list-disc list-inside">
          <li>Micro-frontends architecture</li>
          <li>Performance optimization</li>
          <li>Accessibility and SEO improvements</li>
        </ul>
      </div>
    </div>
  </section>
}

export default Experience;