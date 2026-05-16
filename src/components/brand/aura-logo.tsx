import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

export function AuraLogo({
  className,
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div
      className={cn(
        "relative grid place-items-center rounded-xl gradient-orange text-black shadow-[0_8px_24px_-12px_rgba(245,158,11,0.7)]",
        className
      )}
      style={{ width: size, height: size }}
    >
      <Sparkles size={size * 0.55} strokeWidth={2.5} />
    </div>
  );
}

export function AuraWordmark({ subtitle = "Premium Tier" }: { subtitle?: string }) {
  return (
    <div className="flex items-center gap-3">
      <AuraLogo size={38} />
      <div className="leading-tight">
        <div className="text-[15px] font-semibold tracking-tight">Aura Finance</div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--primary)]/90">
          {subtitle}
        </div>
      </div>
    </div>
  );
}
