"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import NewsCard from "@/components/newscard";
import SummarizeButton from "@/components/summarizebutton";

export default function HomePage() {
  const [articles, setArticles] = useState([
    {
      title: "OpenAI Launches New GPT Model",
      desc: "The latest GPT release focuses on speed and accuracy with improved reasoning.",
      img: "/gpt.jpg",
    },
    {
      title: "Google DeepMind Unveils Robotics Breakthrough",
      desc: "DeepMind showcases AI-controlled robots learning new tasks autonomously.",
      img: "/bots.jpg",
    },
    {
      title: "Anthropic Expands Claude Capabilities",
      desc: "Claude gets advanced multimodal features and better contextual memory.",
      img: "/expands.jpg",
    },
  ]);

  return (
    <div className="px-8 py-10">
      <h1 className="text-4xl font-bold text-center mb-6 text-white">
        📰 AI News Digest
      </h1>
      <p className="text-center text-gray-400 mb-10">
        Stay updated with the latest AI breakthroughs and tech trends.
      </p>

      <SummarizeButton onSummarize={() => alert("AI Summary Coming Soon! 🤖")} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {articles.map((item) => (
          <NewsCard key={item.title} article={item} />
        ))}
      </motion.div>
    </div>
  );
}
