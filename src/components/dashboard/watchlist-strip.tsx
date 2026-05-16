"use client";

import { useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";
import { PillTabs } from "@/components/ui/pill-tabs";
import { watchlist } from "@/lib/mock-data";
import { formatINR, formatPct } from "@/lib/format";
import { cn } from "@/lib/cn";

type Tab = "watchlist" | "gainers" | "losers";

export function WatchlistStrip() {
  const [tab, setTab] = useState<Tab>("watchlist");

  const items = useMemo(() => {
    if (tab === "gainers")
      return [...watchlist].filter((w) => w.changePct > 0).sort((a, b) => b.changePct - a.changePct);
    if (tab === "losers")
      return [...watchlist].filter((w) => w.changePct < 0).sort((a, b) => a.changePct - b.changePct);
    return watchlist;
  }, [tab]);

  return (
    <Card className="p-5">
      <div className="mb-3 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <h3 className="text-base font-semibold tracking-tight">Markets</h3>
        <PillTabs<Tab>
          options={[
            { value: "watchlist", label: "Watchlist" },
            { value: "gainers", label: "Top Gainers" },
            { value: "losers", label: "Top Losers" },
          ]}
          value={tab}
          onChange={setTab}
          size="sm"
        />
      </div>

      <div className="-mx-1 flex gap-3 overflow-x-auto pb-1 scrollbar-none">
        {items.length === 0 && (
          <div className="px-1 py-6 text-sm text-muted">Nothing here yet.</div>
        )}
        {items.map((w) => {
          const positive = w.changePct >= 0;
          const data = w.spark.map((v, i) => ({ x: i, v }));
          return (
            <div
              key={w.symbol}
              className="min-w-[180px] flex-shrink-0 rounded-2xl border border-subtle bg-elev-2/60 p-4 transition hover:border-strong"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">{w.symbol}</div>
                  <div className="text-[11px] text-dim">{w.name}</div>
                </div>
                <span
                  className={cn(
                    "text-[11px] font-semibold",
                    positive ? "text-positive" : "text-negative"
                  )}
                >
                  {formatPct(w.changePct)}
                </span>
              </div>
              <div className="mt-3 text-[15px] font-bold mono-num">
                {formatINR(w.price, { decimals: 0 })}
              </div>
              <div className="mt-2 h-9 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <Line
                      type="monotone"
                      dataKey="v"
                      dot={false}
                      strokeWidth={1.8}
                      stroke={positive ? "var(--positive)" : "var(--negative)"}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
