import React from 'react';

const articles = [
  {
    image: "https://media.licdn.com/dms/image/v2/D4D12AQFIkFK5Wds8CA/article-cover_image-shrink_720_1280/B4DZz5ZU__JsAI-/0/1773710699734?e=1776297600&v=beta&t=rn2vTRPkj7iwhbHb75t9X5CJiXeUrzXVnAGM5aWwCZA",
    title: "Running AI Directly in the Browser with TensorFlow.js",
    description:
      "Exploration of running machine learning models directly in the browser using TensorFlow.js, enabling real-time inference without backend dependency.",
    url: "https://www.linkedin.com/pulse/running-ai-directly-browser-tensorflowjs-flavio-silva-z7lof/",
  },
  {
    image: "https://media.licdn.com/dms/image/v2/D4D12AQHjCqYZt-Bk6Q/article-cover_image-shrink_423_752/B4DZo6Hu6HJIAU-/0/1761911697463?e=1776297600&v=beta&t=5bIxaKBEF-lJO-KqkAhnpvDXli-iFDliiNSfb4rwaJU",
    title: "Why pnpm is Becoming the Standard in Modern Frontend Projects",
    description:
      "A deep dive into pnpm and how it improves dependency management, performance, and disk efficiency in large-scale frontend applications.",
    url: "https://www.linkedin.com/pulse/why-pnpm-becoming-standard-modern-frontend-projects-flavio-silva-rpugf/",
  },
  {
    image: "https://media.licdn.com/dms/image/v2/D4D12AQG7RStP2IbDug/article-cover_image-shrink_720_1280/B4DZoc6PWMGgAI-/0/1761421621582?e=1776297600&v=beta&t=OsAHt9V7QQjbX5Pu8bpltkq86nnvktkxUfTV7tc1XL8",
    title: "Nested Containers in Tailwind: When Components Understand Layout",
    description:
      "Advanced Tailwind CSS patterns using nested containers to create smarter, layout-aware components.",
    url: "https://www.linkedin.com/pulse/nested-containers-tailwind-when-components-understand-flavio-silva-prnrf/",
  },
  {
    image: "https://media.licdn.com/dms/image/v2/D4D12AQGkHKAP16u34g/article-cover_image-shrink_720_1280/B4DZnk4bZVHwAM-/0/1760481623279?e=1776297600&v=beta&t=I91cPoCAvgDKIeJanLIR0c7pIhT-Bpr6pQi_TSMT5Qs",
    title: "Protect Your Frontend from Malicious AI Bots with AWS WAF",
    description:
      "Practical strategies to protect frontend applications against automated threats using AWS WAF and modern security techniques.",
    url: "https://www.linkedin.com/pulse/protect-your-frontend-from-malicious-ai-bots-aws-waf-flavio-silva-shm4f/",
  },
  {
    image: "https://media.licdn.com/dms/image/v2/D4D12AQGcwbq1eGzzhQ/article-cover_image-shrink_720_1280/B4DZnUsVa_JcAI-/0/1760210016901?e=1776297600&v=beta&t=NP0sTKPUrDsH4kVk9_5kaAVQrCZ7vnPBjHGl48O-WDk",
    title: "Boost Performance with the User Timing API",
    description:
      "How to measure real user performance using the User Timing API and move beyond console.time for production-grade insights.",
    url: "https://www.linkedin.com/pulse/boost-performance-user-timing-api-ditch-consoletime-flavio-silva-cvrzf/",
  },
];

const Articles: React.FC = () => {
  return <section className="py-20 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-semibold mb-8">
      Articles & Technical Insights
    </h2>

    <p className="text-gray-400 mb-10 max-w-3xl">
      I write about frontend engineering, performance optimization, modern tooling,
      and scalable architecture. My articles focus on real-world problems and practical
      solutions used in production environments.
    </p>

    <div className="grid md:grid-cols-3 gap-8">
      {articles.map((article) => (
        <a
          key={article.title}
          href={article.url}
          target="_blank"
          className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition block"
        >
          <img src={article.image} alt={article.title} className="w-full h-48 object-cover rounded-md mb-4" />
          <h3 className="text-xl font-bold mb-2">
            {article.title}
          </h3>

          <p className="text-sm text-gray-400">
            {article.description}
          </p>
        </a>
      ))}
    </div>
  </section>
}

export default Articles;