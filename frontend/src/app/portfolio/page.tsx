"use client";

import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useReadContracts } from "wagmi";
import { useEffect, useState, useMemo } from "react";
import { erc20Abi } from "viem";

type Stock = {
  symbol: string;
  name: string;
  icon_url: string;
  contract_address: string;
  price?: number;
};

export default function Portfolio() {
  const { address, isConnected } = useAccount();
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [holdings, setHoldings] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/stocks")
      .then(res => res.json())
      .then(data => setStocks(data.stocks || []));
  }, []);

  const contracts = useMemo(() => {
    if (!address || stocks.length === 0) return [];
    return stocks.slice(0, 60).map(s => ({
      address: s.contract_address as `0x${string}`,
      abi: erc20Abi,
      functionName: "balanceOf" as const,
      args: [address],
    }));
  }, [address, stocks]);

  const { data } = useReadContracts({
    contracts,
    query: { enabled: isConnected && contracts.length > 0 },
  });

  useEffect(() => {
    if (!data) return;
    const list: any[] = [];
    data.forEach((res, i) => {
      if (res.status === "success" && res.result && BigInt(res.result as any) > 0n) {
        const stock = stocks[i];
        const balance = Number(res.result) / 1e18;
        list.push({
          ...stock,
          balance,
          value: (stock.price || 0) * balance,
        });
      }
    });
    setHoldings(list);
  }, [data, stocks]);

  const totalValue = holdings.reduce((sum, h) => sum + (h.value || 0), 0);

  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      <header className="border-b border-white/10 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/"><img src="/logo.png" alt="Base Pulse" className="h-10" /></Link>
          <nav className="flex gap-5 text-sm">
            <Link href="/" className="text-gray-400 hover:text-white">Markets</Link>
            <Link href="/portfolio" className="font-medium">Portfolio</Link>
            <Link href="/watchlist" className="text-gray-400 hover:text-white">Watchlist</Link>
            <Link href="/compare" className="text-gray-400 hover:text-white">Compare</Link>
            <Link href="/intel" className="text-gray-400 hover:text-white">Intel</Link>
          </nav>
        </div>
        <ConnectButton />
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-semibold mb-1">Portfolio</h1>
        <p className="text-gray-400 mb-8">Your tokenized stock holdings on Base</p>

        {!isConnected ? (
          <div className="border border-white/10 rounded-2xl p-12 text-center">
            <p className="mb-4 text-gray-400">Connect your wallet to view holdings</p>
            <ConnectButton />
          </div>
        ) : holdings.length === 0 ? (
          <div className="border border-white/10 rounded-2xl p-12 text-center text-gray-500">
            No tokenized stocks found in this wallet.
          </div>
        ) : (
          <>
            <div className="mb-8 text-2xl font-semibold">
              Total Value: ${totalValue.toFixed(2)}
            </div>
            <div className="space-y-3">
              {holdings.map((h) => (
                <div key={h.symbol} className="flex items-center justify-between bg-[#0C0F14] border border-white/10 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <img src={h.icon_url} alt="" className="w-10 h-10 rounded-lg bg-white p-0.5" />
                    <div>
                      <div className="font-medium">{h.symbol}</div>
                      <div className="text-xs text-gray-500">{h.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{h.balance.toFixed(4)}</div>
                    <div className="text-sm text-gray-400">${h.value.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}