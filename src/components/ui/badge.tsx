import * as React from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "positive" | "negative" | "primary" | "violet" | "teal";

const tones: Record<Tone, string> = {
  neutral: "bg-white/[0.06] text-muted border-white/10",
  positive: "bg-[rgba(34,197,94,0.12)] text-positive border-[rgba(34,197,94,0.25)]",
  negative: "bg-[rgba(248,113,113,0.12)] text-negative border-[rgba(248,113,113,0.25)]",
  primary: "bg-[var(--primary-soft)] text-[var(--primary)] border-[rgba(245,158,11,0.25)]",
  violet: "bg-[rgba(139,92,246,0.12)] text-[#a78bfa] border-[rgba(139,92,246,0.25)]",
  teal: "bg-[rgba(20,184,166,0.12)] text-[#2dd4bf] border-[rgba(20,184,166,0.25)]",
};

export function Badge({
  tone = "neutral",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
