"use client";
import Image from "next/image";

export default function NewsCard({ article }: { article: any }) {
  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition hover:-translate-y-1 duration-300">
      <Image
        src={article.img}
        alt={article.title}
        width={400}
        height={250}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
        <p className="text-gray-400">{article.desc}</p>
      </div>
    </div>
  );
}
