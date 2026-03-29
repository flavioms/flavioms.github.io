import React from 'react';
import { Mail, Phone, MessageCircle } from "lucide-react";

const Contact: React.FC = () => {
  return <section className="py-20 px-6 text-center bg-gray-900">
    <h2 className="text-3xl font-semibold mb-6">Contact</h2>

    <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
      Feel free to reach out for discussions about frontend engineering,
      performance optimization, or building scalable web applications.
    </p>

    <div className="flex flex-col items-center gap-4">
      <a
        href="mailto:flaviomartins_silva@hotmail.com"
        className="flex items-center gap-3 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
      >
        <Mail className="w-5 h-5" />
        flaviomartins_silva@hotmail.com
      </a>

      <a
        href="tel:+5524992380390"
        className="flex items-center gap-3 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
      >
        <Phone className="w-5 h-5" />
        +55 24 99238-0390
      </a>

      <a
        href="https://wa.me/5524992380390"
        target="_blank"
        className="flex items-center gap-3 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
      >
        <MessageCircle className="w-5 h-5" />
        Chat on WhatsApp
      </a>
    </div>
  </section>
}

export default Contact;