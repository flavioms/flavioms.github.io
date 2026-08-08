"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "../_hooks/use-language";
import { useScrollReveal } from "../_hooks/use-scroll-reveal";

// Real published article titles/descriptions — kept in a single language
// (as originally written on LinkedIn) rather than translated.
const articles = [
  {
    image:
      "https://media.licdn.com/dms/image/v2/D4D12AQFIkFK5Wds8CA/article-cover_image-shrink_720_1280/B4DZz5ZU__JsAI-/0/1773710699734?e=1776297600&v=beta&t=rn2vTRPkj7iwhbHb75t9X5CJiXeUrzXVnAGM5aWwCZA",
    title: "Running AI Directly in the Browser with TensorFlow.js",
    description:
      "Exploration of running machine learning models directly in the browser using TensorFlow.js, enabling real-time inference without backend dependency.",
    url: "https://www.linkedin.com/pulse/running-ai-directly-browser-tensorflowjs-flavio-silva-z7lof/",
  },
  {
    image:
      "https://media.licdn.com/dms/image/v2/D4D12AQHjCqYZt-Bk6Q/article-cover_image-shrink_423_752/B4DZo6Hu6HJIAU-/0/1761911697463?e=1776297600&v=beta&t=5bIxaKBEF-lJO-KqkAhnpvDXli-iFDliiNSfb4rwaJU",
    title: "Why pnpm is Becoming the Standard in Modern Frontend Projects",
    description:
      "A deep dive into pnpm and how it improves dependency management, performance, and disk efficiency in large-scale frontend applications.",
    url: "https://www.linkedin.com/pulse/why-pnpm-becoming-standard-modern-frontend-projects-flavio-silva-rpugf/",
  },
  {
    image:
      "https://media.licdn.com/dms/image/v2/D4D12AQG7RStP2IbDug/article-cover_image-shrink_720_1280/B4DZoc6PWMGgAI-/0/1761421621582?e=1776297600&v=beta&t=OsAHt9V7QQjbX5Pu8bpltkq86nnvktkxUfTV7tc1XL8",
    title: "Nested Containers in Tailwind: When Components Understand Layout",
    description:
      "Advanced Tailwind CSS patterns using nested containers to create smarter, layout-aware components.",
    url: "https://www.linkedin.com/pulse/nested-containers-tailwind-when-components-understand-flavio-silva-prnrf/",
  },
  {
    image:
      "https://media.licdn.com/dms/image/v2/D4D12AQGkHKAP16u34g/article-cover_image-shrink_720_1280/B4DZnk4bZVHwAM-/0/1760481623279?e=1776297600&v=beta&t=I91cPoCAvgDKIeJanLIR0c7pIhT-Bpr6pQi_TSMT5Qs",
    title: "Protect Your Frontend from Malicious AI Bots with AWS WAF",
    description:
      "Practical strategies to protect frontend applications against automated threats using AWS WAF and modern security techniques.",
    url: "https://www.linkedin.com/pulse/protect-your-frontend-from-malicious-ai-bots-aws-waf-flavio-silva-shm4f/",
  },
  {
    image:
      "https://media.licdn.com/dms/image/v2/D4D12AQGcwbq1eGzzhQ/article-cover_image-shrink_720_1280/B4DZnUsVa_JcAI-/0/1760210016901?e=1776297600&v=beta&t=NP0sTKPUrDsH4kVk9_5kaAVQrCZ7vnPBjHGl48O-WDk",
    title: "Boost Performance with the User Timing API",
    description:
      "How to measure real user performance using the User Timing API and move beyond console.time for production-grade insights.",
    url: "https://www.linkedin.com/pulse/boost-performance-user-timing-api-ditch-consoletime-flavio-silva-cvrzf/",
  },
];

const Articles: React.FC = () => {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLElement>({ targets: ".article-card" });

  return (
    <section id="articles" ref={ref} className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24">
      <h2 className="mb-8 text-3xl font-semibold">{t.articles.heading}</h2>

      <p className="mb-10 max-w-3xl text-gray-400">{t.articles.intro}</p>

      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((article) => (
          <a
            key={article.title}
            href={article.url}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="article-card animated-border group block overflow-hidden rounded-xl bg-gray-900"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-gray-950/60 opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100">
                <ExternalLink className="h-8 w-8 text-white" />
              </div>
            </div>

            <div className="p-6">
              <h3 className="mb-2 text-xl font-bold">{article.title}</h3>
              <p className="text-sm text-gray-400">{article.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Articles;
