"use client";

import { useState } from "react";
import { ArrowUpDown, ChevronDown, History } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { exchange } from "@/lib/mock-data";

export function ExchangeRateCard() {
  const [send, setSend] = useState<number>(exchange.from.amount);
  const [receive, setReceive] = useState<number>(exchange.to.amount);
  const [flipped, setFlipped] = useState(false);

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold tracking-tight">Exchange Rate</h3>
        <button className="inline-flex items-center gap-1 text-xs text-[var(--primary)] hover:underline">
          History <History size={12} />
        </button>
      </div>

      <div className="mt-4 space-y-2">
        <SwapRow
          label="You Send"
          symbol={flipped ? exchange.to.symbol : exchange.from.symbol}
          balance={flipped ? exchange.to.balance : exchange.from.balance}
          value={send}
          onChange={setSend}
          color={flipped ? "teal" : "orange"}
        />
        <div className="relative -my-1.5 flex justify-center">
          <button
            onClick={() => {
              setFlipped((s) => !s);
              const a = send;
              setSend(receive);
              setReceive(a);
            }}
            className="grid h-9 w-9 place-items-center rounded-full bg-elev-2 border border-strong text-foreground transition hover:bg-[#1d2129]"
            aria-label="Swap"
          >
            <ArrowUpDown size={14} />
          </button>
        </div>
        <SwapRow
          label="You Receive"
          symbol={flipped ? exchange.from.symbol : exchange.to.symbol}
          balance={flipped ? exchange.from.balance : exchange.to.balance}
          value={receive}
          onChange={setReceive}
          color={flipped ? "orange" : "teal"}
        />
      </div>

      <Button
        size="lg"
        className="mt-4 w-full"
        onClick={() =>
          toast.success("Exchange queued (demo)", {
            description: `${send} ${flipped ? exchange.to.symbol : exchange.from.symbol} → ${receive} ${flipped ? exchange.from.symbol : exchange.to.symbol}`,
          })
        }
      >
        Exchange Now
      </Button>
    </Card>
  );
}

function SwapRow({
  label,
  symbol,
  balance,
  value,
  onChange,
  color,
}: {
  label: string;
  symbol: string;
  balance: number;
  value: number;
  onChange: (v: number) => void;
  color: "orange" | "teal";
}) {
  const grad =
    color === "orange"
      ? "from-[#f97316] to-[#fbbf24]"
      : "from-[#14b8a6] to-[#22d3ee]";
  return (
    <div className="rounded-xl bg-elev-2 border border-subtle p-3.5">
      <div className="flex items-center justify-between text-[11px] text-muted">
        <span>{label}</span>
        <span>Balance: {balance}</span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <button
          className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${grad} px-3 py-1 text-xs font-semibold text-black/90`}
        >
          <span className="inline-block h-4 w-4 rounded-full bg-black/20" />
          {symbol} <ChevronDown size={12} />
        </button>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="w-32 bg-transparent text-right text-lg font-semibold mono-num outline-none"
        />
      </div>
    </div>
  );
}
