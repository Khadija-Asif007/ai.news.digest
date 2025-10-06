"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="min-h-screen px-8 py-16 bg-gray-50 text-gray-800">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-6 text-gray-900">
            About <span className="text-indigo-600">Me</span>
          </h1>
          <p className="text-lg leading-relaxed text-gray-700 mb-4">
            Hi 👋 I'm Khadija Asif, a passionate web developer who loves
            building modern, elegant, and responsive websites using Next.js,
            TypeScript, and TailwindCSS.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            I enjoy transforming creative ideas into beautiful, functional web
            experiences — blending design and technology seamlessly.
          </p>

          {/* Button */}
          <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition">
            View My Work
          </button>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Image
            src="/about.jpg" // apni image ka path yahan lagao
            alt="About Me"
            width={400}
            height={400}
            className="rounded-2xl shadow-lg object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
