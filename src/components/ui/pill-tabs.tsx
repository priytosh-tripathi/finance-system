"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface PillTabsProps<T extends string> {
  options: { value: T; label: string; icon?: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  size?: "sm" | "md";
  variant?: "primary" | "subtle";
}

export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  className,
  size = "md",
  variant = "primary",
}: PillTabsProps<T>) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-subtle bg-elev-2/60 p-1",
        size === "sm" ? "text-xs" : "text-sm",
        className
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full transition-all",
              size === "sm" ? "h-7 px-3" : "h-9 px-4",
              active
                ? variant === "primary"
                  ? "gradient-orange text-black font-semibold shadow-[0_4px_14px_-4px_rgba(245,158,11,0.6)]"
                  : "bg-white/10 text-foreground"
                : "text-muted hover:text-foreground"
            )}
          >
            {opt.icon}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
