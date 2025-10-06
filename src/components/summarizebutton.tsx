"use client";
import { motion } from "framer-motion";

export default function SummarizeButton({ onSummarize }: { onSummarize: () => void }) {
  return (
    <div className="flex justify-center">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onSummarize}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:opacity-90 transition"
      >
        Summarize News 🔍
      </motion.button>
    </div>
  );
}
