"use client";

import Link from "next/link";

export default function Learn() {
  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      <header className="border-b border-white/10 px-8 py-5 flex items-center gap-8">
        <Link href="/"><img src="/logo.png" alt="Base Pulse" className="h-10" /></Link>
        <nav className="flex gap-5 text-sm">
          <Link href="/" className="text-gray-400 hover:text-white">Markets</Link>
          <Link href="/activity" className="text-gray-400 hover:text-white">Activity</Link>
          <Link href="/learn" className="font-medium">Learn</Link>
          <Link href="/intel" className="text-gray-400 hover:text-white">Intel</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-semibold mb-1">Learn</h1>
        <p className="text-gray-400 mb-10">Educational resources about Base and Tokenized Stocks</p>

        <div className="space-y-8">
          <section className="bg-[#0C0F14] border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-3">What is Base?</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Base is an Ethereum Layer 2 (L2) blockchain built by Coinbase. It offers low fees, high speed, and is designed for onchain applications. It is secured by Ethereum and uses the OP Stack.
            </p>
          </section>

          <section className="bg-[#0C0F14] border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-3">What are Tokenized Stocks?</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Tokenized stocks (like NVDAc, AAPLc) are blockchain representations of real-world stocks. They can be traded 24/7 on Base using decentralized exchanges. They are not the actual stock shares but synthetic or tokenized versions.
            </p>
          </section>

          <section className="bg-[#0C0F14] border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-3">How to Use Base Pulse</h2>
            <ul className="text-gray-300 text-sm space-y-2 list-disc list-inside">
              <li>Connect your wallet (MetaMask or Coinbase Wallet)</li>
              <li>Switch to Base network</li>
              <li>Browse tokenized stocks on the Markets page</li>
              <li>View portfolio holdings</li>
              <li>Trade via Aerodrome Finance</li>
            </ul>
          </section>

          <section className="bg-[#0C0F14] border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-3">Important Links</h2>
            <div className="space-y-2 text-sm">
              <a href="https://docs.base.org" target="_blank" className="block text-blue-400 hover:underline">Base Documentation →</a>
              <a href="https://base.org" target="_blank" className="block text-blue-400 hover:underline">Base Official Website →</a>
              <a href="https://aerodrome.finance" target="_blank" className="block text-blue-400 hover:underline">Aerodrome Finance →</a>
              <a href="https://discord.gg/buildonbase" target="_blank" className="block text-blue-400 hover:underline">Base Discord →</a>
            </div>
          </section>

          <div className="text-xs text-gray-500 pt-4">
            <strong>Disclaimer:</strong> Base Pulse is a community educational project. Not financial advice. Tokenized stocks carry risks. Do your own research.
          </div>
        </div>
      </main>
    </div>
  );
}