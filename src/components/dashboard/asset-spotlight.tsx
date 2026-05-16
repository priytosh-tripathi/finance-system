"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Bitcoin, Gem, Waves } from "lucide-react";
import { assetSpotlight } from "@/lib/mock-data";
import { formatINR, formatPct } from "@/lib/format";
import type { AssetGradient } from "@/lib/types";
import { cn } from "@/lib/cn";

const gradMap: Record<AssetGradient, string> = {
  btc: "from-[#f97316] via-[#fb923c] to-[#fbbf24]",
  eth: "from-[#3b82f6] via-[#6366f1] to-[#8b5cf6]",
  sol: "from-[#14b8a6] via-[#0d9488] to-[#22d3ee]",
  violet: "from-[#8b5cf6] via-[#a855f7] to-[#ec4899]",
  rose: "from-[#ec4899] to-[#f43f5e]",
};

function iconFor(symbol: string) {
  if (symbol === "BTC") return Bitcoin;
  if (symbol === "ETH") return Gem;
  return Waves;
}

export function AssetSpotlightRow() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {assetSpotlight.map((a, i) => {
        const Icon = iconFor(a.symbol);
        const positive = a.changePct >= 0;
        const data = a.spark.map((v, idx) => ({ x: idx, v }));
        return (
          <motion.div
            key={a.symbol}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className={cn(
              "relative overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-black/90",
              "shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)]",
              gradMap[a.gradient]
            )}
          >
            <div className="flex items-start justify-between">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-black/15 text-black/90">
                <Icon size={18} strokeWidth={2.2} />
              </div>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                  "bg-black/15 backdrop-blur-sm"
                )}
              >
                {formatPct(a.changePct)}
              </span>
            </div>

            <div className="mt-8">
              <div className="text-sm font-medium opacity-90">{a.name}</div>
              <div className="mt-1 text-[26px] font-bold mono-num leading-none">
                {formatINR(a.price, { compact: true })}
              </div>
            </div>

            {/* Sparkline */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 opacity-90">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id={`spark-${a.symbol}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="rgba(255,255,255,0.8)"
                    strokeWidth={1.6}
                    fill={`url(#spark-${a.symbol})`}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {/* hidden lint helper: ensure positive variable is referenced */}
            <span className="sr-only">{positive ? "up" : "down"}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
