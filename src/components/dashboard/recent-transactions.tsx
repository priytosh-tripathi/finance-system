"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  CircleDollarSign,
  Coins,
} from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { transactions } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import type { TxnType } from "@/lib/types";
import { cn } from "@/lib/cn";

const meta: Record<
  TxnType,
  { icon: React.ComponentType<{ size?: number }>; tint: string }
> = {
  BUY: { icon: ArrowDownLeft, tint: "bg-[rgba(248,113,113,0.12)] text-negative" },
  SELL: { icon: ArrowUpRight, tint: "bg-[rgba(34,197,94,0.12)] text-positive" },
  DIVIDEND: { icon: Coins, tint: "bg-[var(--primary-soft)] text-[var(--primary)]" },
  DEPOSIT: { icon: Banknote, tint: "bg-[rgba(34,197,94,0.12)] text-positive" },
  WITHDRAW: { icon: CircleDollarSign, tint: "bg-[rgba(248,113,113,0.12)] text-negative" },
};

export function RecentTransactions() {
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold tracking-tight">Recent Transactions</h3>
        <Link href="#" className="text-xs text-[var(--primary)] hover:underline">
          View all
        </Link>
      </div>
      <ul className="space-y-1">
        {transactions.slice(0, 6).map((t) => {
          const M = meta[t.type];
          const positive = t.amount >= 0;
          return (
            <li
              key={t.id}
              className="flex items-center justify-between rounded-xl px-2 py-2.5 transition hover:bg-white/[0.03]"
            >
              <div className="flex items-center gap-3">
                <div className={cn("grid h-9 w-9 place-items-center rounded-xl", M.tint)}>
                  <M.icon size={16} />
                </div>
                <div>
                  <div className="text-sm font-medium leading-tight">{t.title}</div>
                  <div className="mt-0.5 text-xs text-dim">{t.subtitle}</div>
                </div>
              </div>
              <div
                className={cn(
                  "text-sm font-semibold mono-num",
                  positive ? "text-positive" : "text-negative"
                )}
              >
                {positive ? "+" : "−"}
                {formatINR(Math.abs(t.amount), { decimals: 0 })}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
