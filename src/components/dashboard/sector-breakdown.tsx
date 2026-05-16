import { Card, CardTitle, CardSubtitle } from "@/components/ui/card";
import { sectorBreakdown } from "@/lib/mock-data";

export function SectorBreakdown() {
  return (
    <Card className="p-5 md:p-6">
      <div>
        <CardTitle>Sector Breakdown</CardTitle>
        <CardSubtitle className="mt-1">Where your money is invested</CardSubtitle>
      </div>

      <div className="mt-5 space-y-4">
        {sectorBreakdown.map((s) => (
          <div key={s.name}>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">{s.name}</span>
              <span className="mono-num font-medium">{s.pct}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full"
                style={{ width: `${s.pct}%`, background: s.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
