"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

type Stock = {
  symbol: string;
  name: string;
  icon_url: string;
  price?: number;
  change24h?: number;
  contract_address?: string;
};

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [stocks, setStocks] = useState<Stock[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("basepulse-watchlist");
    if (saved) setWatchlist(JSON.parse(saved));

    fetch("http://localhost:8000/stocks")
      .then(res => res.json())
      .then(data => setStocks(data.stocks || []));
  }, []);

  const watched = stocks.filter(s => watchlist.includes(s.symbol));

  const remove = (symbol: string) => {
    const updated = watchlist.filter(s => s !== symbol);
    setWatchlist(updated);
    localStorage.setItem("basepulse-watchlist", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      <header className="border-b border-white/10 px-8 py-5 flex items-center gap-8">
        <Link href="/"><img src="/logo.png" alt="Base Pulse" className="h-10" /></Link>
        <nav className="flex gap-5 text-sm">
          <Link href="/" className="text-gray-400 hover:text-white">Markets</Link>
          <Link href="/portfolio" className="text-gray-400 hover:text-white">Portfolio</Link>
          <Link href="/watchlist" className="font-medium">Watchlist</Link>
          <Link href="/compare" className="text-gray-400 hover:text-white">Compare</Link>
          <Link href="/news" className="text-gray-400 hover:text-white">News</Link>
          <Link href="/intel" className="text-gray-400 hover:text-white">Intel</Link>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-semibold mb-1">Watchlist</h1>
        <p className="text-gray-400 mb-8">Stocks you're tracking</p>

        {watched.length === 0 ? (
          <div className="border border-white/10 rounded-2xl p-12 text-center text-gray-500">
            No stocks in your watchlist yet.<br />
            Go to <Link href="/" className="text-blue-400 hover:underline">Markets</Link> and click "+ Watchlist".
          </div>
        ) : (
          <div className="space-y-3">
            {watched.map(s => (
              <div key={s.symbol} className="flex items-center justify-between bg-[#0C0F14] border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <img src={s.icon_url} alt="" className="w-10 h-10 rounded-lg bg-white p-0.5" />
                  <div>
                    <div className="font-medium">{s.symbol}</div>
                    <div className="text-xs text-gray-500">{s.name}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="font-medium">${s.price?.toFixed(2) || "—"}</div>
                    <div className={`text-sm ${(s.change24h || 0) >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {(s.change24h || 0) > 0 ? "+" : ""}{s.change24h?.toFixed(2)}%
                    </div>
                  </div>
                  <button onClick={() => remove(s.symbol)} className="text-gray-500 hover:text-red-400 text-sm">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}