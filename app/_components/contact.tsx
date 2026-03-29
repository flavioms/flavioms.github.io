import React from 'react';

const Contact: React.FC = () => {
  return <section className="py-20 px-6 text-center">
    <h2 className="text-3xl font-semibold mb-6">Contact</h2>

    <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
      Feel free to reach out for discussions about frontend engineering, performance optimization, or building scalable web applications.
    </p>

    <div className="space-y-2">
      <p>Email: flaviomartins_silva@hotmail.com</p>
      <p>Phone: +55 24 99238-0390</p>
    </div>
  </section>
}

export default Contact;