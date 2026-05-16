import { Card, CardTitle, CardSubtitle } from "@/components/ui/card";
import { goals } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GoalsCard() {
  return (
    <Card className="p-5 md:p-6">
      <div className="flex items-start justify-between">
        <div>
          <CardTitle>Goals</CardTitle>
          <CardSubtitle className="mt-1">Track what you&apos;re saving for</CardSubtitle>
        </div>
        <Button variant="outline" size="sm">
          <Plus size={14} /> New
        </Button>
      </div>

      <ul className="mt-5 space-y-4">
        {goals.map((g) => {
          const pct = Math.min(100, (g.saved / g.target) * 100);
          return (
            <li key={g.id}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{g.title}</span>
                <span className="text-xs text-muted">by {g.deadline}</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, background: g.color }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-xs">
                <span className="text-muted mono-num">
                  {formatINR(g.saved, { compact: true })} of {formatINR(g.target, { compact: true })}
                </span>
                <span className="mono-num font-medium">{pct.toFixed(0)}%</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
