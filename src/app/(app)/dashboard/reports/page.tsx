"use client";

import { Download, FileText, Receipt, FileSpreadsheet, Banknote } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardSubtitle, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { reports } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const typeMeta = {
  TAX:       { label: "Tax",       tone: "primary" as const, icon: Receipt },
  PNL:       { label: "P&L",       tone: "positive" as const, icon: FileSpreadsheet },
  DIVIDEND:  { label: "Dividend",  tone: "violet" as const, icon: Banknote },
  STATEMENT: { label: "Statement", tone: "teal" as const, icon: FileText },
};

export default function ReportsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Reports"
        subtitle="Tax-ready statements, P&L and history — exported in a click."
      />

      {/* Highlight cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <HighlightCard
          title="Capital Gains FY 2025-26"
          desc="Computed across equity, mutual funds & crypto. Ready for ITR."
          cta="Generate"
        />
        <HighlightCard
          title="Tax Harvesting Suggestions"
          desc="Realise ~₹38,400 in losses to offset short-term gains this year."
          cta="View suggestions"
          tone="violet"
        />
        <HighlightCard
          title="P&L Summary FY 2025-26"
          desc="Total realised P&L, brokerage and other charges in one PDF."
          cta="Download"
        />
      </div>

      <Card className="p-5 md:p-6">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <CardTitle>All Reports</CardTitle>
            <CardSubtitle className="mt-1">Recently generated and standing statements</CardSubtitle>
          </div>
          <Button size="sm" variant="outline" onClick={() => toast.success("All reports queued (demo)")}>
            <Download size={14} /> Download all
          </Button>
        </div>

        <ul className="divide-y divide-[var(--border)]">
          {reports.map((r) => {
            const M = typeMeta[r.type];
            return (
              <li key={r.id} className="flex flex-col items-start justify-between gap-3 py-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className={cn("grid h-10 w-10 place-items-center rounded-xl", toneBg(M.tone))}>
                    <M.icon size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{r.title}</div>
                    <div className="mt-0.5 text-xs text-dim">{r.period} · {r.size}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={M.tone}>{M.label}</Badge>
                  <Button size="sm" variant="outline" onClick={() => toast.success(`${r.title} downloaded (demo)`)}>
                    <Download size={14} /> Download
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}

function HighlightCard({
  title,
  desc,
  cta,
  tone = "primary",
}: {
  title: string;
  desc: string;
  cta: string;
  tone?: "primary" | "violet" | "teal";
}) {
  const grad =
    tone === "violet"
      ? "from-[#8b5cf6]/30 via-[#ec4899]/15 to-transparent"
      : tone === "teal"
      ? "from-[#14b8a6]/30 via-[#22d3ee]/15 to-transparent"
      : "from-[#f59e0b]/30 via-[#fb923c]/15 to-transparent";
  return (
    <div className="relative overflow-hidden rounded-2xl border border-subtle bg-elev p-5">
      <div className={cn("absolute inset-0 -z-10 bg-gradient-to-br opacity-90", grad)} />
      <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 text-sm text-muted">{desc}</p>
      <Button size="sm" className="mt-4" onClick={() => toast.success(`${cta} (demo)`)}>
        {cta}
      </Button>
    </div>
  );
}

function toneBg(tone: "primary" | "positive" | "violet" | "teal") {
  if (tone === "positive") return "bg-[rgba(34,197,94,0.12)] text-positive";
  if (tone === "violet") return "bg-[rgba(139,92,246,0.12)] text-[#a78bfa]";
  if (tone === "teal") return "bg-[rgba(20,184,166,0.12)] text-[#2dd4bf]";
  return "bg-[var(--primary-soft)] text-[var(--primary)]";
}
