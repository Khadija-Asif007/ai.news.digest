"use client";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-16"
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        Contact Me 💌
      </h1>
      <p className="text-gray-600 max-w-md text-center mb-10">
        I’d love to hear from you! Whether it’s a project, job opportunity, or
        just a friendly hello — drop a message below.
      </p>

      <form className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-medium">
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-medium">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2 font-medium">
            Message
          </label>
          <textarea
            placeholder="Write your message..."
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            required
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Send Message ✉️
        </motion.button>
      </form>
    </motion.section>
  );
}
