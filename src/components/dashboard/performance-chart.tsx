"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardSubtitle, CardTitle } from "@/components/ui/card";
import { PillTabs } from "@/components/ui/pill-tabs";
import { performanceSeries } from "@/lib/mock-data";
import type { PerfRange } from "@/lib/types";
import { formatINR } from "@/lib/format";

const ranges: { value: PerfRange; label: string }[] = [
  { value: "24H", label: "24H" },
  { value: "1W", label: "1W" },
  { value: "1M", label: "1M" },
  { value: "1Y", label: "1Y" },
];

export function PerformanceChart() {
  const [range, setRange] = useState<PerfRange>("1M");
  const data = performanceSeries[range];

  const { minV, maxV } = useMemo(() => {
    const vs = data.map((d) => d.v);
    return { minV: Math.min(...vs), maxV: Math.max(...vs) };
  }, [data]);

  const pad = (maxV - minV) * 0.15;

  return (
    <Card className="p-5 md:p-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <CardTitle>Portfolio Performance</CardTitle>
          <CardSubtitle className="mt-1">Overview of your asset growth</CardSubtitle>
        </div>
        <PillTabs<PerfRange>
          options={ranges}
          value={range}
          onChange={setRange}
          size="sm"
        />
      </div>

      <div className="mt-6 h-[280px] md:h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 24, right: 10, bottom: 0, left: -20 }}
          >
            <defs>
              <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.55} />
                <stop offset="45%" stopColor="#ec4899" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0.04} />
              </linearGradient>
              <linearGradient id="perfStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="t"
              stroke="#6b7280"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
              minTickGap={28}
            />
            <YAxis
              stroke="#6b7280"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              width={56}
              domain={[minV - pad, maxV + pad]}
              tickFormatter={(v) => formatINR(v, { compact: true, noSymbol: true })}
            />
            <Tooltip
              cursor={{
                stroke: "#f59e0b",
                strokeDasharray: "4 4",
                strokeWidth: 1,
              }}
              content={<ChartTooltip data={data} />}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke="url(#perfStroke)"
              strokeWidth={2.5}
              fill="url(#perfFill)"
              activeDot={{
                r: 6,
                fill: "#f59e0b",
                stroke: "#0b0d12",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

interface TooltipPayload { value: number; payload: { t: string } }
function ChartTooltip({
  active,
  payload,
  data,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  data?: { t: string; v: number }[];
}) {
  if (!active || !payload?.length || !data) return null;
  const v = payload[0].value;
  const t = payload[0].payload.t;
  const idx = data.findIndex((d) => d.t === t);
  const prev = idx > 0 ? data[idx - 1].v : v;
  const delta = v - prev;
  const positive = delta >= 0;
  return (
    <div className="rounded-xl border border-strong bg-elev-2/95 px-3 py-2 shadow-2xl backdrop-blur">
      <div className={positive ? "text-[11px] text-positive" : "text-[11px] text-negative"}>
        {positive ? "+" : "−"}
        {formatINR(Math.abs(delta), { decimals: 0 })} {positive ? "↑" : "↓"}
      </div>
      <div className="text-[15px] font-semibold mono-num text-[var(--primary)]">
        {formatINR(v, { decimals: 0 })}
      </div>
    </div>
  );
}
