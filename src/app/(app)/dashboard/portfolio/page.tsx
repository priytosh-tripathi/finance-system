"use client";

import { Download, Filter } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { QuickStatsRow } from "@/components/dashboard/quick-stats-row";
import { AllocationDonut } from "@/components/dashboard/allocation-donut";
import { SectorBreakdown } from "@/components/dashboard/sector-breakdown";
import { HoldingsTable } from "@/components/dashboard/holdings-table";
import { GoalsCard } from "@/components/dashboard/goals-card";
import { toast } from "sonner";

export default function PortfolioPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Portfolio"
        subtitle="Deep-dive into every holding, allocation and goal."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter size={14} /> Filter
            </Button>
            <Button size="sm" onClick={() => toast.success("Export queued (demo)")}>
              <Download size={14} /> Export
            </Button>
          </>
        }
      />

      <QuickStatsRow />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <AllocationDonut />
        </div>
        <div className="xl:col-span-4">
          <SectorBreakdown />
        </div>
        <div className="xl:col-span-4">
          <GoalsCard />
        </div>
      </div>

      <HoldingsTable />
    </div>
  );
}
