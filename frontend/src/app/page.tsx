"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useReadContracts } from "wagmi";
import { useEffect, useState, useMemo } from "react";
import { erc20Abi } from "viem";
import Link from "next/link";

type Stock = {
  symbol: string;
  name: string;
  icon_url: string;
  total_supply: number;
  contract_address: string;
  price?: number;
  change24h?: number;
  liquidity?: number;
  volume24h?: number;
};

export default function Home() {
  const { address, isConnected } = useAccount();
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Stock | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "gainers" | "losers" | "high-liq">("all");
  const [sortBy, setSortBy] = useState<"price" | "change" | "liquidity">("liquidity");
  const [holdings, setHoldings] = useState<Set<string>>(new Set());
  const [dark, setDark] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/stocks")
      .then((res) => res.json())
      .then((data) => {
        setStocks(data.stocks || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const contracts = useMemo(() => {
    if (!address || stocks.length === 0) return [];
    return stocks.slice(0, 50).map((s) => ({
      address: s.contract_address as `0x${string}`,
      abi: erc20Abi,
      functionName: "balanceOf" as const,
      args: [address],
    }));
  }, [address, stocks]);

  const { data: balanceData } = useReadContracts({
    contracts,
    query: { enabled: isConnected && contracts.length > 0 },
  });

  useEffect(() => {
    if (!balanceData || !address) return;
    const held = new Set<string>();
    balanceData.forEach((result, i) => {
      if (result.status === "success" && result.result && BigInt(result.result as any) > 0n) {
        held.add(stocks[i].contract_address.toLowerCase());
      }
    });
    setHoldings(held);
  }, [balanceData, stocks, address]);

  const filtered = useMemo(() => {
    let list = stocks.filter((s) =>
      s.symbol.toLowerCase().includes(search.toLowerCase()) ||
      s.name.toLowerCase().includes(search.toLowerCase())
    );
    if (filter === "gainers") list = list.filter((s) => (s.change24h || 0) > 0);
    if (filter === "losers") list = list.filter((s) => (s.change24h || 0) < 0);
    if (filter === "high-liq") list = list.filter((s) => (s.liquidity || 0) > 100000);

    list.sort((a, b) => {
      if (sortBy === "price") return (b.price || 0) - (a.price || 0);
      if (sortBy === "change") return (b.change24h || 0) - (a.change24h || 0);
      return (b.liquidity || 0) - (a.liquidity || 0);
    });
    return list;
  }, [stocks, search, filter, sortBy]);

  const addToWatchlist = (symbol: string) => {
    const saved = JSON.parse(localStorage.getItem("basepulse-watchlist") || "[]");
    if (!saved.includes(symbol)) {
      saved.push(symbol);
      localStorage.setItem("basepulse-watchlist", JSON.stringify(saved));
      alert(`${symbol} added to Watchlist`);
    } else {
      alert(`${symbol} already in Watchlist`);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${dark ? "bg-[#05070A] text-white" : "bg-gray-50 text-gray-900"}`}>
      <header className={`border-b px-8 py-5 flex items-center justify-between sticky top-0 z-40 backdrop-blur-xl ${dark ? "border-white/10 bg-[#05070A]/90" : "border-gray-200 bg-white/90"}`}>
        <div className="flex items-center gap-8">
          <Link href="/">
            <img src="/logo.png" alt="Base Pulse" className="h-11" />
          </Link>
          <nav className="flex gap-5 text-sm">
            <Link href="/" className="font-medium">Markets</Link>
            <Link href="/portfolio" className="text-gray-400 hover:text-white">Portfolio</Link>
            <Link href="/watchlist" className="text-gray-400 hover:text-white">Watchlist</Link>
            <Link href="/compare" className="text-gray-400 hover:text-white">Compare</Link>
            <Link href="/news" className="text-gray-400 hover:text-white">News</Link>
            <Link href="/activity" className="text-gray-400 hover:text-white">Activity</Link>
            <Link href="/learn" className="text-gray-400 hover:text-white">Learn</Link>
            <Link href="/intel" className="text-gray-400 hover:text-white">Intel</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setDark(!dark)} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${dark ? "bg-white/10 hover:bg-white/15" : "bg-gray-100 hover:bg-gray-200"}`}>
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
          <ConnectButton />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-semibold tracking-tight">Tokenized Stocks</h1>
          <p className={`mt-2 ${dark ? "text-gray-400" : "text-gray-600"}`}>Live markets on Base • {filtered.length} assets</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <input type="text" placeholder="Search by name or ticker..." value={search} onChange={(e) => setSearch(e.target.value)} className={`rounded-xl px-4 py-2.5 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-blue-500/40 border ${dark ? "bg-white/5 border-white/10" : "bg-white border-gray-300"}`} />
          <select value={filter} onChange={(e) => setFilter(e.target.value as any)} className={`rounded-xl px-4 py-2.5 text-sm border ${dark ? "bg-white/5 border-white/10" : "bg-white border-gray-300"}`}>
            <option value="all">All</option>
            <option value="gainers">Gainers</option>
            <option value="losers">Losers</option>
            <option value="high-liq">High Liquidity</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className={`rounded-xl px-4 py-2.5 text-sm border ${dark ? "bg-white/5 border-white/10" : "bg-white border-gray-300"}`}>
            <option value="liquidity">Sort by Liquidity</option>
            <option value="price">Sort by Price</option>
            <option value="change">Sort by 24h Change</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => <div key={i} className={`h-44 rounded-2xl animate-pulse ${dark ? "bg-white/5" : "bg-gray-200"}`} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((stock) => {
              const isHeld = holdings.has(stock.contract_address.toLowerCase());
              const change = stock.change24h || 0;
              return (
                <div key={stock.symbol} onClick={() => setSelected(stock)} className={`rounded-2xl p-5 cursor-pointer transition-all duration-200 border relative ${dark ? "bg-[#0C0F14] border-white/10 hover:border-blue-500/40 hover:bg-[#11151C]" : "bg-white border-gray-200 hover:border-blue-300 shadow-sm"}`}>
                  {isHeld && <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-sm">✓</div>}
                  <div className="flex items-center gap-3 mb-4">
                    <img src={stock.icon_url} alt="" className="w-12 h-12 rounded-xl bg-white p-1 object-contain" />
                    <div>
                      <div className="font-semibold">{stock.symbol}</div>
                      <div className="text-xs text-gray-500 line-clamp-1">{stock.name}</div>
                    </div>
                  </div>
                  <div className="flex items-end justify-between mb-3">
                    <div>
                      <div className="text-2xl font-semibold">${stock.price?.toFixed(2) || "—"}</div>
                      <div className={`text-sm font-medium ${change >= 0 ? "text-emerald-400" : "text-red-400"}`}>{change > 0 ? "+" : ""}{change.toFixed(2)}%</div>
                    </div>
                    <div className="text-right text-sm">
                      <div className="text-gray-500 text-xs">Liquidity</div>
                      <div>${((stock.liquidity || 0) / 1000).toFixed(0)}K</div>
                    </div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); addToWatchlist(stock.symbol); }} className="w-full text-xs py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300">
                    + Watchlist
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {selected && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-[#0C0F14] border border-white/10 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-4">
              <img src={selected.icon_url} alt="" className="w-14 h-14 rounded-xl bg-white p-1" />
              <div>
                <h3 className="text-2xl font-semibold">{selected.symbol}</h3>
                <p className="text-gray-400 text-sm">{selected.name}</p>
              </div>
            </div>

            <iframe src={`https://dexscreener.com/base/${selected.contract_address}?embed=1&theme=dark&trades=0&info=0`} className="w-full h-64 rounded-xl mb-4 border border-white/10" />

            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-gray-400">Price</span><span className="font-semibold text-lg">${selected.price?.toFixed(2) || "—"}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">24h Change</span><span className={(selected.change24h || 0) >= 0 ? "text-emerald-400" : "text-red-400"}>{(selected.change24h || 0) > 0 ? "+" : ""}{selected.change24h?.toFixed(2)}%</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Liquidity</span><span>${(selected.liquidity || 0).toLocaleString()}</span></div>
            </div>

            <input
              type="number"
              placeholder="Set price alert (press Enter)"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm mb-4"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const price = Number((e.target as HTMLInputElement).value);
                  if (price > 0) {
                    const alerts = JSON.parse(localStorage.getItem("basepulse-alerts") || "[]");
                    alerts.push({ symbol: selected.symbol, price });
                    localStorage.setItem("basepulse-alerts", JSON.stringify(alerts));
                    alert(`Alert set: ${selected.symbol} @ $${price}`);
                  }
                }
              }}
            />

            <div className="flex gap-3">
              <a href={`https://aerodrome.finance/swap?inputCurrency=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&outputCurrency=${selected.contract_address}`} target="_blank" className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-center py-3 rounded-xl text-sm font-medium">Buy</a>
              <a href={`https://aerodrome.finance/swap?inputCurrency=${selected.contract_address}&outputCurrency=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`} target="_blank" className="flex-1 bg-red-600 hover:bg-red-500 text-center py-3 rounded-xl text-sm font-medium">Sell</a>
            </div>
            <button onClick={() => setSelected(null)} className="w-full mt-3 text-sm text-gray-500 hover:text-gray-300">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}