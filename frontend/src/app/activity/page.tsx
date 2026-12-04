"use client";

import Link from "next/link";

export default function Activity() {
  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      <header className="border-b border-white/10 px-8 py-5 flex items-center gap-8">
        <Link href="/"><img src="/logo.png" alt="Base Pulse" className="h-10" /></Link>
        <nav className="flex gap-5 text-sm">
          <Link href="/" className="text-gray-400 hover:text-white">Markets</Link>
          <Link href="/news" className="text-gray-400 hover:text-white">News</Link>
          <Link href="/activity" className="font-medium">Activity</Link>
          <Link href="/learn" className="text-gray-400 hover:text-white">Learn</Link>
          <Link href="/intel" className="text-gray-400 hover:text-white">Intel</Link>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-semibold mb-1">Onchain Activity</h1>
        <p className="text-gray-400 mb-8">Large transfers, whale movements & Base activity</p>

        <div className="grid gap-4">
          <a href="https://basescan.org/txs" target="_blank" className="block bg-[#0C0F14] border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition">
            <div className="font-semibold text-lg">BaseScan - Latest Transactions</div>
            <div className="text-sm text-gray-400 mt-1">Real-time onchain transactions on Base</div>
          </a>

          <a href="https://basescan.org/tokentxns" target="_blank" className="block bg-[#0C0F14] border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition">
            <div className="font-semibold text-lg">Token Transfers</div>
            <div className="text-sm text-gray-400 mt-1">ERC-20 and token movements</div>
          </a>

          <a href="https://dexscreener.com/base" target="_blank" className="block bg-[#0C0F14] border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition">
            <div className="font-semibold text-lg">DexScreener - Large Trades</div>
            <div className="text-sm text-gray-400 mt-1">High volume trades and whale activity</div>
          </a>

          <a href="https://dune.com/browse/dashboards?q=base" target="_blank" className="block bg-[#0C0F14] border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition">
            <div className="font-semibold text-lg">Dune Analytics</div>
            <div className="text-sm text-gray-400 mt-1">Onchain dashboards and whale tracking</div>
          </a>

          <a href="https://app.nansen.ai" target="_blank" className="block bg-[#0C0F14] border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition">
            <div className="font-semibold text-lg">Nansen</div>
            <div className="text-sm text-gray-400 mt-1">Smart money and whale labels</div>
          </a>

          <a href="https://basescan.org/accounts" target="_blank" className="block bg-[#0C0F14] border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition">
            <div className="font-semibold text-lg">Top Accounts</div>
            <div className="text-sm text-gray-400 mt-1">Highest balance wallets on Base</div>
          </a>
        </div>
      </main>
    </div>
  );
}