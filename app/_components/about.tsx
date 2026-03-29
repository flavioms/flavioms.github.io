import React from 'react';

const About: React.FC = () => {
  return <section className="py-20 px-6 max-w-5xl mx-auto">
    <h2 className="text-3xl font-semibold mb-6">About Me</h2>

    <div className="space-y-4 text-gray-400 leading-relaxed">
      <p>
        I'm a Senior Frontend Engineer with over 12 years of experience in
        technology and more than 5 years focused on modern frontend
        development. I specialize in building scalable and
        high-performance web applications using React, Next.js, and
        TypeScript.
      </p>

      <p>
        My work is centered around delivering real business impact through
        performance optimization, SEO strategies, and conversion-focused
        interfaces. I focus on creating fast, accessible (a11y), and
        reliable applications that provide excellent user experiences
        across devices.
      </p>

      <p>
        I have strong experience with frontend architecture, including
        design systems, component-driven development, micro-frontends,
        SSR/SSG strategies, and integration with APIs and analytics
        platforms.
      </p>
    </div>
  </section>
}

export default About;