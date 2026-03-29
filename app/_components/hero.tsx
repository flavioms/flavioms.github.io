import React from 'react';

const Hero: React.FC = () => {
  return <section
    className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 bg-cover bg-center"
    style={{
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('/background.jpg')",
      backgroundBlendMode: "darken"
    }}
  >
    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
      Flavio Martins
      <br />
      Senior Frontend Engineer
    </h1>

    <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
      I build scalable, high-performance web applications using React,
      Next.js, and TypeScript, with strong focus on SEO, performance
      optimization, and conversion.
    </p>

    <p className="text-md text-gray-400 mt-4 max-w-2xl">
      12+ years in IT • 5+ years in frontend engineering • Experience with
      global platforms, design systems, and high-impact digital products.
    </p>

    <div className="mt-8 flex flex-col sm:flex-row gap-4">
      <a
        href="https://www.linkedin.com/in/flavio-martins/"
        target="_blank"
        className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:opacity-80 transition"
      >
        Connect on LinkedIn
      </a>

      <a
        href="https://github.com/flavioms"
        target="_blank"
        className="px-6 py-3 border border-gray-500 rounded-lg font-medium hover:bg-gray-800 transition"
      >
        View GitHub
      </a>
    </div>
  </section>
}

export default Hero;