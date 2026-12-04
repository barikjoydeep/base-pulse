"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NewsItem = {
  title: string;
  url: string;
  source: string;
  image?: string;
};

export default function News() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/news")
      .then(res => res.json())
      .then(data => {
        setNews(data.news || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const staticNews: NewsItem[] = [
    { title: "Base Official Blog", url: "https://blog.base.org", source: "Base" },
    { title: "Base on X (Twitter)", url: "https://x.com/base", source: "X" },
    { title: "Base Discord", url: "https://discord.gg/buildonbase", source: "Discord" },
    { title: "Base Documentation", url: "https://docs.base.org", source: "Base" },
    { title: "Base Mirror", url: "https://base.mirror.xyz", source: "Mirror" },
    { title: "DexScreener Base", url: "https://dexscreener.com/base", source: "DexScreener" },
  ];

  const displayNews = news.length > 0 ? news : staticNews;

  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      <header className="border-b border-white/10 px-8 py-5 flex items-center gap-8">
        <Link href="/"><img src="/logo.png" alt="Base Pulse" className="h-10" /></Link>
        <nav className="flex gap-5 text-sm">
          <Link href="/" className="text-gray-400 hover:text-white">Markets</Link>
          <Link href="/news" className="font-medium">News</Link>
          <Link href="/activity" className="text-gray-400 hover:text-white">Activity</Link>
          <Link href="/intel" className="text-gray-400 hover:text-white">Intel</Link>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-semibold mb-1">News & Updates</h1>
        <p className="text-gray-400 mb-8">Latest Base & crypto ecosystem news</p>

        {loading ? (
          <div className="text-gray-500">Loading...</div>
        ) : (
          <div className="grid gap-5">
            {displayNews.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="flex gap-5 bg-[#0C0F14] border border-white/10 rounded-2xl p-5 hover:border-blue-500/40 transition"
              >
                {item.image && (
                  <img src={item.image} alt="" className="w-28 h-20 object-cover rounded-lg flex-shrink-0" />
                )}
                <div>
                  <div className="font-medium leading-snug">{item.title}</div>
                  <div className="text-sm text-gray-500 mt-2">{item.source}</div>
                </div>
              </a>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}