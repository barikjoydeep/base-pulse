"use client";

import Link from "next/link";
import { useState } from "react";

const sources = [
  {
    title: "Official Updates",
    items: [
      { name: "Base Website", url: "https://base.org", logo: "https://base.org/favicon.ico" },
      { name: "Base Blog", url: "https://blog.base.org", logo: "https://base.org/favicon.ico" },
      { name: "Documentation", url: "https://docs.base.org", logo: "https://docs.base.org/favicon.ico" },
      { name: "Mirror", url: "https://base.mirror.xyz", logo: "https://mirror.xyz/favicon.ico" },
    ],
  },
  {
    title: "Developer Activity",
    items: [
      { name: "GitHub - base-org", url: "https://github.com/base-org", logo: "https://github.githubassets.com/favicons/favicon.svg" },
      { name: "Contracts", url: "https://github.com/base-org/contracts", logo: "https://github.githubassets.com/favicons/favicon.svg" },
      { name: "Build on Base", url: "https://docs.base.org/build", logo: "https://docs.base.org/favicon.ico" },
      { name: "Ecosystem", url: "https://base.org/ecosystem", logo: "https://base.org/favicon.ico" },
    ],
  },
  {
    title: "Markets & Tokens",
    items: [
      { name: "Tokenized Stocks", url: "/", logo: "/logo.png" },
      { name: "DexScreener", url: "https://dexscreener.com/base", logo: "https://dexscreener.com/favicon.ico" },
      { name: "CoinGecko", url: "https://www.coingecko.com/en/chains/base", logo: "https://www.coingecko.com/favicon.ico" },
      { name: "DeFiLlama", url: "https://defillama.com/chain/Base", logo: "https://defillama.com/favicon.ico" },
    ],
  },
  {
    title: "Whale & Onchain",
    items: [
      { name: "BaseScan", url: "https://basescan.org", logo: "https://basescan.org/favicon.ico" },
      { name: "Latest Txns", url: "https://basescan.org/txs", logo: "https://basescan.org/favicon.ico" },
      { name: "Dune Analytics", url: "https://dune.com/browse/dashboards?q=base", logo: "https://dune.com/favicon.ico" },
      { name: "Nansen", url: "https://app.nansen.ai", logo: "https://nansen.ai/favicon.ico" },
    ],
  },
  {
    title: "News & Social",
    items: [
      { name: "Base Twitter / X", url: "https://x.com/base", logo: "https://abs.twimg.com/favicons/twitter.3.ico" },
      { name: "Base Discord", url: "https://discord.gg/buildonbase", logo: "https://discord.com/assets/favicon.ico" },
      { name: "Reddit", url: "https://www.reddit.com/r/BaseChain/", logo: "https://www.redditstatic.com/desktop2x/favicon/favicon-32x32.png" },
      { name: "Farcaster", url: "https://farcaster.xyz", logo: "https://farcaster.xyz/favicon.ico" },
    ],
  },
  {
    title: "Analytics",
    items: [
      { name: "L2Beat", url: "https://l2beat.com/scaling/projects/base", logo: "https://l2beat.com/favicon.ico" },
      { name: "Token Terminal", url: "https://www.tokenterminal.com", logo: "https://tokenterminal.com/favicon.ico" },
      { name: "Growthepie", url: "https://growthepie.com/chains/base", logo: "https://growthepie.com/favicon.ico" },
    ],
  },
];

export default function IntelPage() {
  const [dark, setDark] = useState(true);

  return (
    <div className={`min-h-screen ${dark ? "bg-[#05070A] text-white" : "bg-gray-50 text-gray-900"}`}>
      <header className={`border-b px-8 py-5 flex items-center justify-between sticky top-0 z-40 backdrop-blur-xl ${dark ? "border-white/10 bg-[#05070A]/90" : "border-gray-200 bg-white/90"}`}>
        <div className="flex items-center gap-8">
          <Link href="/">
            <img src="/logo.png" alt="Base Pulse" className="h-10" />
          </Link>
          <nav className="flex gap-6 text-sm">
            <Link href="/" className="text-gray-400 hover:text-white">Markets</Link>
            <Link href="/intel" className="font-medium text-blue-400">Intelligence</Link>
          </nav>
        </div>
        <button onClick={() => setDark(!dark)} className={`px-4 py-2 rounded-lg text-sm ${dark ? "bg-white/10" : "bg-gray-100"}`}>
          {dark ? "Light" : "Dark"}
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-semibold">Base Ecosystem Intelligence</h1>
          <p className="text-gray-400 mt-2">Daily updates, developer activity, markets, whales & analytics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sources.map((section) => (
            <div key={section.title} className={`rounded-2xl p-6 border ${dark ? "bg-[#0C0F14] border-white/10" : "bg-white border-gray-200 shadow-sm"}`}>
              <h3 className="text-lg font-semibold mb-5">{section.title}</h3>
              <div className="space-y-3">
                {section.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target={item.url.startsWith("/") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="flex items-center gap-3 group hover:text-blue-400 transition"
                  >
                    <img src={item.logo} alt="" className="w-5 h-5 rounded object-contain bg-white p-0.5" />
                    <span className="text-sm">{item.name}</span>
                    <span className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition">→</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-xs text-gray-500 max-w-3xl">
          <strong>Disclaimer:</strong> Base Pulse is a community educational project. Not affiliated with Base or Coinbase. All external links are third-party resources.
        </div>
      </main>
    </div>
  );
}