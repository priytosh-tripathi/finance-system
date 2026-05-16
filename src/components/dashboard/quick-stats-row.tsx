"use client";

import { Card } from "@/components/ui/card";
import { formatINR, formatPct } from "@/lib/format";
import { portfolioSummary } from "@/lib/mock-data";
import { cn } from "@/lib/cn";
import { ArrowDownRight, ArrowUpRight, TrendingUp, Wallet } from "lucide-react";

interface Stat {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
  icon: React.ComponentType<{ size?: number }>;
}

const stats: Stat[] = [
  {
    label: "Invested",
    value: formatINR(portfolioSummary.invested, { decimals: 0 }),
    icon: Wallet,
  },
  {
    label: "Current Value",
    value: formatINR(portfolioSummary.totalBalance, { decimals: 0 }),
    delta: formatPct(portfolioSummary.changePct),
    positive: portfolioSummary.changePct >= 0,
    icon: TrendingUp,
  },
  {
    label: "Total Returns",
    value: formatINR(portfolioSummary.returns, { decimals: 0 }),
    delta: formatPct(portfolioSummary.changePct),
    positive: portfolioSummary.returns >= 0,
    icon: portfolioSummary.returns >= 0 ? ArrowUpRight : ArrowDownRight,
  },
  {
    label: "XIRR",
    value: `${portfolioSummary.xirr.toFixed(1)}%`,
    delta: "annualised",
    positive: portfolioSummary.xirr >= 0,
    icon: TrendingUp,
  },
];

export function QuickStatsRow() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label} className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted">{s.label}</span>
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
              <s.icon size={14} />
            </span>
          </div>
          <div className={cn("mt-2 text-xl font-bold mono-num", s.positive === false && "text-negative")}>
            {s.value}
          </div>
          {s.delta && (
            <div className={cn("mt-1 text-[11px]", s.positive ? "text-positive" : s.positive === false ? "text-negative" : "text-dim")}>
              {s.delta}
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
