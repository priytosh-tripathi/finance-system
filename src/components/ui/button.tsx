"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "subtle" | "gradient";
type Size = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap select-none";

const variants: Record<Variant, string> = {
  primary:
    "gradient-orange text-black shadow-[0_8px_24px_-8px_rgba(245,158,11,0.55)] hover:brightness-110 active:scale-[0.98]",
  gradient:
    "gradient-orange text-black shadow-[0_8px_24px_-8px_rgba(245,158,11,0.55)] hover:brightness-110 active:scale-[0.98]",
  secondary:
    "bg-elev-2 text-foreground border border-subtle hover:bg-[#1d2129] active:scale-[0.98]",
  ghost: "text-foreground hover:bg-white/5",
  outline:
    "border border-subtle text-foreground hover:bg-white/[0.04] hover:border-strong",
  subtle: "bg-white/[0.04] text-foreground hover:bg-white/[0.07]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-[15px]",
  icon: "h-10 w-10 p-0",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
);
Button.displayName = "Button";
