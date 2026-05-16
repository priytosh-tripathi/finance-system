"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { PillTabs } from "@/components/ui/pill-tabs";
import { AssetSpotlightRow } from "@/components/dashboard/asset-spotlight";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { ProfileBalanceCard } from "@/components/dashboard/profile-balance";
import { ExchangeRateCard } from "@/components/dashboard/exchange-rate";
import { HoldingsTable } from "@/components/dashboard/holdings-table";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { WatchlistStrip } from "@/components/dashboard/watchlist-strip";
import { useDemoToast } from "@/components/dashboard/use-demo-toast";

type FilterTab = "wallet" | "statistic" | "transaction" | "portfolio";

export default function DashboardPage() {
  const [tab, setTab] = useState<FilterTab>("wallet");
  useDemoToast();

  return (
    <div className="space-y-5">
      {/* Filter row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PillTabs<FilterTab>
          options={[
            { value: "wallet", label: "My Wallet" },
            { value: "statistic", label: "Statistic" },
            { value: "transaction", label: "Transaction" },
            { value: "portfolio", label: "Portfolio" },
          ]}
          value={tab}
          onChange={setTab}
        />
        <button className="inline-flex items-center gap-2 rounded-full border border-subtle bg-elev-2/60 px-4 py-2 text-sm text-muted transition hover:text-foreground">
          <SlidersHorizontal size={14} /> Filter
        </button>
      </div>

      {/* Top grid: left 8 / right 4 */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-8">
          <AssetSpotlightRow />
          <PerformanceChart />
        </div>
        <div className="space-y-5 xl:col-span-4">
          <ProfileBalanceCard />
          <ExchangeRateCard />
        </div>
      </div>

      {/* Below the fold */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <HoldingsTable />
        </div>
        <div className="xl:col-span-4">
          <RecentTransactions />
        </div>
      </div>

      <WatchlistStrip />
    </div>
  );
}
