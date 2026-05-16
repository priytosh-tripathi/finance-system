"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardSubtitle, CardTitle } from "@/components/ui/card";
import { allocation } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";

const total = allocation.reduce((s, a) => s + a.value, 0);

export function AllocationDonut() {
  return (
    <Card className="p-5 md:p-6">
      <div>
        <CardTitle>Allocation</CardTitle>
        <CardSubtitle className="mt-1">By asset class</CardSubtitle>
      </div>

      <div className="relative mx-auto mt-3 h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={allocation}
              dataKey="value"
              innerRadius={60}
              outerRadius={88}
              paddingAngle={3}
              stroke="none"
            >
              {allocation.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "var(--bg-elev-2)",
                border: "1px solid var(--border-strong)",
                borderRadius: 12,
                fontSize: 12,
              }}
              formatter={(v) => formatINR(Number(v), { decimals: 0 })}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center">
            <div className="text-[11px] text-muted">Total</div>
            <div className="mono-num text-lg font-bold gradient-text">
              {formatINR(total, { compact: true })}
            </div>
          </div>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {allocation.map((a) => {
          const pct = (a.value / total) * 100;
          return (
            <li key={a.name} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: a.color }}
                />
                <span className="text-muted">{a.name}</span>
              </span>
              <span className="mono-num">
                <span className="text-foreground">{pct.toFixed(1)}%</span>
                <span className="ml-2 text-dim">{formatINR(a.value, { compact: true })}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
