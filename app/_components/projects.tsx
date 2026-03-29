import React from 'react';

const Projects: React.FC = () => {
  return <section className="py-20 px-6 bg-gray-900">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold mb-8">Projects & Case Studies</h2>

      <p className="text-gray-400 mb-10 max-w-3xl">
        A selection of projects demonstrating expertise in frontend architecture,
        performance optimization, SEO strategies, and measurable business impact.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        {/* Project 1 */}
        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Lead Qualification Funnel</h3>
          <p className="text-sm text-gray-400 mb-4">
            High-performance acquisition funnel built with Next.js using SSR and SSG strategies,
            focused on SEO, conversion optimization, and analytics tracking.
          </p>

          <ul className="text-sm text-gray-400 space-y-1">
            <li>• +35% increase in conversion rate</li>
            <li>• Integrated with analytics (Segment, Amplitude)</li>
            <li>• A/B testing with measurable impact</li>
            <li>• Optimized Core Web Vitals</li>
          </ul>
        </div>

        {/* Project 2 */}
        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Scalable Design System</h3>
          <p className="text-sm text-gray-400 mb-4">
            Component-driven design system used across multiple products,
            enabling faster development, consistency, and scalability.
          </p>

          <ul className="text-sm text-gray-400 space-y-1">
            <li>• Reusable UI components</li>
            <li>• Integrated with Tailwind and CSS-in-JS</li>
            <li>• Reduced development time across teams</li>
            <li>• Improved UI consistency</li>
          </ul>
        </div>

        {/* Project 3 */}
        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Frontend Performance Optimization</h3>
          <p className="text-sm text-gray-400 mb-4">
            Performance-focused improvements in large-scale applications,
            targeting loading time, rendering efficiency, and SEO ranking.
          </p>

          <ul className="text-sm text-gray-400 space-y-1">
            <li>• Reduced page load time significantly</li>
            <li>• Improved Lighthouse scores</li>
            <li>• Optimized bundle size and code splitting</li>
            <li>• Enhanced user experience and retention</li>
          </ul>
        </div>

        {/* Project 4 */}
        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-bold mb-2">Micro-Frontend Architecture</h3>
          <p className="text-sm text-gray-400 mb-4">
            Implementation of scalable micro-frontend architecture in enterprise
            environments, improving modularity and team autonomy.
          </p>

          <ul className="text-sm text-gray-400 space-y-1">
            <li>• Independent deployable modules</li>
            <li>• Improved scalability and maintainability</li>
            <li>• Better team collaboration</li>
            <li>• Reduced coupling between systems</li>
          </ul>
        </div>

      </div>
    </div>
  </section>

}

export default Projects;