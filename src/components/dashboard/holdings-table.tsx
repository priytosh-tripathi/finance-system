"use client";

import { useState } from "react";
import { ArrowUpDown } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { holdings } from "@/lib/mock-data";
import { formatINR, formatNumber, formatPct } from "@/lib/format";
import type { Holding, AssetClass } from "@/lib/types";

type SortKey = keyof Pick<Holding, "name" | "qty" | "avg" | "ltp" | "pnl" | "pnlPct">;

const classTone: Record<AssetClass, "primary" | "violet" | "teal" | "neutral"> = {
  crypto: "primary",
  stock: "violet",
  mf: "teal",
  cash: "neutral",
};

export function HoldingsTable() {
  const [sort, setSort] = useState<SortKey>("pnlPct");
  const [dir, setDir] = useState<"asc" | "desc">("desc");

  const sorted = [...holdings].sort((a, b) => {
    const va = a[sort];
    const vb = b[sort];
    if (typeof va === "number" && typeof vb === "number") {
      return dir === "asc" ? va - vb : vb - va;
    }
    return dir === "asc"
      ? String(va).localeCompare(String(vb))
      : String(vb).localeCompare(String(va));
  });

  function onSort(key: SortKey) {
    if (key === sort) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSort(key);
      setDir("desc");
    }
  }

  return (
    <Card className="p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold tracking-tight">Holdings</h3>
        <Link href="#" className="text-xs text-[var(--primary)] hover:underline">
          View all
        </Link>
      </div>

      <div className="-mx-2 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-dim">
              <th className="px-3 py-2 font-medium">
                <SortBtn label="Asset" k="name" sort={sort} dir={dir} onClick={onSort} />
              </th>
              <th className="px-3 py-2 text-right font-medium">
                <SortBtn label="Qty" k="qty" sort={sort} dir={dir} onClick={onSort} right />
              </th>
              <th className="px-3 py-2 text-right font-medium">
                <SortBtn label="Avg" k="avg" sort={sort} dir={dir} onClick={onSort} right />
              </th>
              <th className="px-3 py-2 text-right font-medium">
                <SortBtn label="LTP" k="ltp" sort={sort} dir={dir} onClick={onSort} right />
              </th>
              <th className="px-3 py-2 text-right font-medium">
                <SortBtn label="P&L" k="pnl" sort={sort} dir={dir} onClick={onSort} right />
              </th>
              <th className="px-3 py-2 text-right font-medium">
                <SortBtn label="P&L %" k="pnlPct" sort={sort} dir={dir} onClick={onSort} right />
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((h) => {
              const pos = h.pnl >= 0;
              return (
                <tr
                  key={h.symbol}
                  className="border-t border-subtle transition hover:bg-white/[0.03]"
                >
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.06] text-xs font-bold">
                        {h.symbol.slice(0, 3)}
                      </div>
                      <div>
                        <div className="font-medium leading-tight">{h.name}</div>
                        <div className="mt-0.5 flex items-center gap-2">
                          <span className="text-xs text-dim">{h.symbol}</span>
                          <Badge tone={classTone[h.assetClass]} className="px-1.5 py-0 text-[10px]">
                            {labelFor(h.assetClass)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right mono-num">{formatNumber(h.qty, h.qty < 1 ? 4 : 2)}</td>
                  <td className="px-3 py-3 text-right mono-num text-muted">{formatINR(h.avg, { decimals: 0 })}</td>
                  <td className="px-3 py-3 text-right mono-num">{formatINR(h.ltp, { decimals: 0 })}</td>
                  <td className={cn("px-3 py-3 text-right mono-num font-medium", pos ? "text-positive" : "text-negative")}>
                    {pos ? "+" : "−"}
                    {formatINR(Math.abs(h.pnl), { decimals: 0 })}
                  </td>
                  <td className={cn("px-3 py-3 text-right mono-num font-semibold", pos ? "text-positive" : "text-negative")}>
                    {formatPct(h.pnlPct)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function labelFor(c: AssetClass) {
  return c === "crypto" ? "Crypto" : c === "stock" ? "Stock" : c === "mf" ? "MF" : "Cash";
}

function SortBtn({
  label,
  k,
  sort,
  dir,
  onClick,
  right,
}: {
  label: string;
  k: SortKey;
  sort: SortKey;
  dir: "asc" | "desc";
  onClick: (k: SortKey) => void;
  right?: boolean;
}) {
  const active = k === sort;
  return (
    <button
      type="button"
      onClick={() => onClick(k)}
      className={cn(
        "inline-flex items-center gap-1 transition hover:text-foreground",
        active && "text-foreground",
        right && "justify-end"
      )}
    >
      {label}
      <ArrowUpDown
        size={10}
        className={cn("transition", active ? "opacity-100" : "opacity-40", dir === "asc" && "rotate-180")}
      />
    </button>
  );
}
