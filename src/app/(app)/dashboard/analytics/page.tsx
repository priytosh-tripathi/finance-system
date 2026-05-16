"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardSubtitle, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QuickStatsRow } from "@/components/dashboard/quick-stats-row";
import { AllocationDonut } from "@/components/dashboard/allocation-donut";
import { SectorBreakdown } from "@/components/dashboard/sector-breakdown";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { monthlyReturns, holdings } from "@/lib/mock-data";
import { formatPct, formatINR } from "@/lib/format";
import { cn } from "@/lib/cn";

export default function AnalyticsPage() {
  // Top movers (best & worst holdings by % P&L)
  const sortedByPct = [...holdings]
    .filter((h) => h.pnlPct !== 0)
    .sort((a, b) => b.pnlPct - a.pnlPct);
  const top = sortedByPct.slice(0, 3);
  const bottom = sortedByPct.slice(-3).reverse();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Analytics"
        subtitle="Performance, monthly returns, and what's driving your portfolio."
      />

      <QuickStatsRow />

      <PerformanceChart />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Monthly returns bar chart */}
        <Card className="p-5 md:p-6 xl:col-span-8">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Monthly Returns</CardTitle>
              <CardSubtitle className="mt-1">Last 12 months · portfolio total return</CardSubtitle>
            </div>
            <div className="flex gap-2 text-xs">
              <Badge tone="positive">Gain</Badge>
              <Badge tone="negative">Loss</Badge>
            </div>
          </div>

          <div className="mt-5 h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyReturns} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#6b7280"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                  width={40}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  contentStyle={{
                    background: "var(--bg-elev-2)",
                    border: "1px solid var(--border-strong)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                  formatter={(v) => formatPct(Number(v))}
                />
                <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
                  {monthlyReturns.map((m) => (
                    <Cell key={m.month} fill={m.pct >= 0 ? "var(--positive)" : "var(--negative)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="space-y-5 xl:col-span-4">
          <AllocationDonut />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="p-5 md:p-6 xl:col-span-4">
          <CardTitle>Top Performers</CardTitle>
          <CardSubtitle className="mt-1">Your best 3 holdings</CardSubtitle>
          <ul className="mt-4 space-y-2">
            {top.map((h) => (
              <MoverRow key={h.symbol} symbol={h.symbol} name={h.name} pnl={h.pnl} pnlPct={h.pnlPct} />
            ))}
          </ul>
        </Card>

        <Card className="p-5 md:p-6 xl:col-span-4">
          <CardTitle>Laggards</CardTitle>
          <CardSubtitle className="mt-1">Where you&apos;re losing money</CardSubtitle>
          <ul className="mt-4 space-y-2">
            {bottom.map((h) => (
              <MoverRow key={h.symbol} symbol={h.symbol} name={h.name} pnl={h.pnl} pnlPct={h.pnlPct} />
            ))}
          </ul>
        </Card>

        <div className="xl:col-span-4">
          <SectorBreakdown />
        </div>
      </div>
    </div>
  );
}

function MoverRow({
  symbol,
  name,
  pnl,
  pnlPct,
}: {
  symbol: string;
  name: string;
  pnl: number;
  pnlPct: number;
}) {
  const positive = pnl >= 0;
  return (
    <li className="flex items-center justify-between rounded-xl px-2 py-2 transition hover:bg-white/[0.03]">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.06] text-xs font-bold">
          {symbol.slice(0, 3)}
        </div>
        <div>
          <div className="text-sm font-medium leading-tight">{name}</div>
          <div className="text-[11px] text-dim">{symbol}</div>
        </div>
      </div>
      <div className="text-right">
        <div className={cn("text-sm font-semibold mono-num", positive ? "text-positive" : "text-negative")}>
          {formatPct(pnlPct)}
        </div>
        <div className="mono-num text-[11px] text-dim">
          {positive ? "+" : "−"}
          {formatINR(Math.abs(pnl), { compact: true })}
        </div>
      </div>
    </li>
  );
}
