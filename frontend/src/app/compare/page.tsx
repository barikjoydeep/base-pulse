"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

type Stock = {
  symbol: string;
  name: string;
  icon_url: string;
  price?: number;
  change24h?: number;
  liquidity?: number;
  volume24h?: number;
};

export default function Compare() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/stocks")
      .then(res => res.json())
      .then(data => setStocks(data.stocks || []));
  }, []);

  const toggle = (symbol: string) => {
    setSelected(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol) 
        : prev.length < 3 ? [...prev, symbol] : prev
    );
  };

  const compared = stocks.filter(s => selected.includes(s.symbol));

  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      <header className="border-b border-white/10 px-8 py-5 flex items-center gap-8">
        <Link href="/"><img src="/logo.png" alt="Base Pulse" className="h-10" /></Link>
        <nav className="flex gap-5 text-sm">
          <Link href="/" className="text-gray-400 hover:text-white">Markets</Link>
          <Link href="/portfolio" className="text-gray-400 hover:text-white">Portfolio</Link>
          <Link href="/compare" className="font-medium">Compare</Link>
          <Link href="/watchlist" className="text-gray-400 hover:text-white">Watchlist</Link>
          <Link href="/intel" className="text-gray-400 hover:text-white">Intel</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-semibold mb-1">Compare Stocks</h1>
        <p className="text-gray-400 mb-8">Select up to 3 stocks to compare</p>

        {compared.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {compared.map(s => (
              <div key={s.symbol} className="bg-[#0C0F14] border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <img src={s.icon_url} alt="" className="w-10 h-10 rounded-lg bg-white p-0.5" />
                  <div className="font-semibold">{s.symbol}</div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-400">Price</span><span>${s.price?.toFixed(2) || "—"}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">24h</span><span className={(s.change24h||0)>=0?"text-emerald-400":"text-red-400"}>{s.change24h?.toFixed(2)}%</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Liquidity</span><span>${((s.liquidity||0)/1000).toFixed(0)}K</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Volume</span><span>${((s.volume24h||0)/1000).toFixed(0)}K</span></div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {stocks.slice(0, 60).map(s => (
            <button
              key={s.symbol}
              onClick={() => toggle(s.symbol)}
              className={`text-left border rounded-xl p-3 text-sm transition ${selected.includes(s.symbol) ? "border-blue-500 bg-blue-500/10" : "border-white/10 hover:border-white/30"}`}
            >
              <div className="font-medium">{s.symbol}</div>
              <div className="text-xs text-gray-500 truncate">{s.name}</div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}