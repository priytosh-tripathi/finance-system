"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Search, TrendingUp, TrendingDown, Newspaper } from "lucide-react";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardSubtitle, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PillTabs } from "@/components/ui/pill-tabs";
import { indices, watchlist, newsFeed } from "@/lib/mock-data";
import { formatINR, formatPct, formatNumber } from "@/lib/format";
import { cn } from "@/lib/cn";

type Tab = "all" | "gainers" | "losers";

export default function MarketsPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");

  const filtered = watchlist
    .filter((w) =>
      tab === "gainers" ? w.changePct > 0 : tab === "losers" ? w.changePct < 0 : true
    )
    .filter((w) =>
      q ? `${w.symbol} ${w.name}`.toLowerCase().includes(q.toLowerCase()) : true
    );

  return (
    <div className="space-y-5">
      <PageHeader title="Markets" subtitle="Live tickers, sector indices and what the world is talking about." />

      {/* Indices strip */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {indices.map((idx) => {
          const positive = idx.changePct >= 0;
          const data = idx.spark.map((v, i) => ({ x: i, v }));
          return (
            <Card key={idx.name} className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-dim">{idx.name}</div>
                  <div className="mt-1 text-lg font-semibold mono-num">{formatNumber(idx.value, 2)}</div>
                </div>
                <Badge tone={positive ? "positive" : "negative"}>
                  {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {formatPct(idx.changePct)}
                </Badge>
              </div>
              <div className="mt-2 h-9 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <Line
                      type="monotone"
                      dataKey="v"
                      dot={false}
                      strokeWidth={1.6}
                      stroke={positive ? "var(--positive)" : "var(--negative)"}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Watchlist table */}
        <Card className="p-5 md:p-6 xl:col-span-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <CardTitle>Watchlist</CardTitle>
              <CardSubtitle className="mt-1">Tickers you&apos;re tracking</CardSubtitle>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search
                  size={13}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dim"
                />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search…"
                  className="h-9 w-44 rounded-full bg-elev-2 border border-subtle pl-8 pr-3 text-sm outline-none transition focus:border-[var(--primary)]"
                />
              </div>
              <PillTabs<Tab>
                options={[
                  { value: "all", label: "All" },
                  { value: "gainers", label: "Gainers" },
                  { value: "losers", label: "Losers" },
                ]}
                value={tab}
                onChange={setTab}
                size="sm"
              />
            </div>
          </div>

          <div className="-mx-2 mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-dim">
                  <th className="px-3 py-2 font-medium">Symbol</th>
                  <th className="px-3 py-2 text-right font-medium">Price</th>
                  <th className="px-3 py-2 text-right font-medium">Change</th>
                  <th className="px-3 py-2 text-right font-medium">Trend</th>
                  <th className="px-3 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((w) => {
                  const positive = w.changePct >= 0;
                  const data = w.spark.map((v, i) => ({ x: i, v }));
                  return (
                    <tr key={w.symbol} className="border-t border-subtle transition hover:bg-white/[0.03]">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.06] text-xs font-bold">
                            {w.symbol.slice(0, 3)}
                          </div>
                          <div>
                            <div className="font-medium leading-tight">{w.name}</div>
                            <div className="text-xs text-dim">{w.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right mono-num">{formatINR(w.price, { decimals: 0 })}</td>
                      <td className={cn("px-3 py-3 text-right mono-num font-semibold", positive ? "text-positive" : "text-negative")}>
                        {formatPct(w.changePct)}
                      </td>
                      <td className="px-3 py-3">
                        <div className="ml-auto h-7 w-24">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                              <Line
                                type="monotone"
                                dataKey="v"
                                dot={false}
                                strokeWidth={1.6}
                                stroke={positive ? "var(--positive)" : "var(--negative)"}
                                isAnimationActive={false}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <button className="text-muted transition hover:text-[var(--primary)]" aria-label="Star">
                          <Star size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-3 py-8 text-center text-sm text-muted">
                      No matches.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* News feed */}
        <Card className="p-5 md:p-6 xl:col-span-4">
          <div className="flex items-center justify-between">
            <CardTitle>Market News</CardTitle>
            <Newspaper size={14} className="text-muted" />
          </div>
          <ul className="mt-4 space-y-3">
            {newsFeed.map((n) => (
              <li key={n.id} className="group">
                <Link href="#" className="block rounded-xl p-3 -mx-3 transition hover:bg-white/[0.03]">
                  <div className="flex items-center gap-2 text-[11px]">
                    <Badge tone={n.tag === "crypto" ? "violet" : n.tag === "company" ? "teal" : "primary"} className="px-1.5 py-0">
                      {n.tag}
                    </Badge>
                    <span className="text-dim">·</span>
                    <span className="text-dim">{n.source}</span>
                    <span className="ml-auto text-dim">{n.time}</span>
                  </div>
                  <div className="mt-1.5 text-[13px] leading-snug group-hover:text-foreground">
                    {n.title}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
