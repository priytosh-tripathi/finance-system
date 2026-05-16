"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { performanceSeries, assetSpotlight, portfolioSummary } from "@/lib/mock-data";
import { formatINR, formatPct } from "@/lib/format";

export function Hero() {
  const series = performanceSeries["1M"];
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pt-16 pb-20 lg:grid-cols-12 lg:pt-24 lg:pb-28">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <Badge tone="primary" className="self-start mb-5">
            <Sparkles size={12} /> Premium Tier · Now in Beta
          </Badge>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Your wealth,
            <br />
            in full <span className="gradient-text-tri">Aura</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Track every investment — crypto, stocks, mutual funds and cash — in one
            beautifully unified dashboard with real-time P&amp;L, smart alerts and
            tax-ready reports.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/login">
              <Button size="lg" className="px-7">
                Open App <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="px-6">
                <Play size={16} /> Live Demo
              </Button>
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-positive" />
              Bank-grade encryption
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[var(--primary)]" />
              No card required
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#a78bfa]" />
              Read-only by default
            </div>
          </div>
        </motion.div>

        {/* Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-6 relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(245,158,11,0.25),transparent_70%)]" />
          <div className="aura-card p-5 lg:p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-muted">Total Balance</div>
                <div className="mt-1 text-4xl font-semibold mono-num gradient-text">
                  {formatINR(portfolioSummary.totalBalance, { decimals: 0 })}
                </div>
              </div>
              <Badge tone={portfolioSummary.changePct >= 0 ? "positive" : "negative"}>
                {portfolioSummary.changePct >= 0 ? (
                  <TrendingUp size={12} />
                ) : (
                  <TrendingDown size={12} />
                )}
                {formatPct(portfolioSummary.changePct)}
              </Badge>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {assetSpotlight.map((a) => (
                <MiniAssetCard key={a.symbol} symbol={a.symbol} pct={a.changePct} grad={a.gradient} />
              ))}
            </div>

            <div className="mt-5 h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series}>
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.8} />
                      <stop offset="50%" stopColor="#ec4899" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="heroStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="50%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="url(#heroStroke)"
                    strokeWidth={2.5}
                    fill="url(#heroGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MiniAssetCard({
  symbol,
  pct,
  grad,
}: {
  symbol: string;
  pct: number;
  grad: "btc" | "eth" | "sol" | "violet" | "rose";
}) {
  const gradients: Record<string, string> = {
    btc: "from-[#f97316] to-[#fbbf24]",
    eth: "from-[#3b82f6] to-[#8b5cf6]",
    sol: "from-[#14b8a6] to-[#22d3ee]",
    violet: "from-[#8b5cf6] to-[#ec4899]",
    rose: "from-[#ec4899] to-[#f43f5e]",
  };
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${gradients[grad]} p-3 text-black/90 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)]`}
    >
      <div className="flex items-center justify-between text-xs font-semibold">
        <span>{symbol}</span>
        <span className="rounded-full bg-black/15 px-2 py-0.5 text-[10px]">
          {formatPct(pct)}
        </span>
      </div>
      <div className="mt-3 text-sm font-bold mono-num">●●●●</div>
    </div>
  );
}
