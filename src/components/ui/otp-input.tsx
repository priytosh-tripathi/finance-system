"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (v: string) => void;
  onComplete?: (v: string) => void;
  autoFocus?: boolean;
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  autoFocus,
}: OtpInputProps) {
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);

  React.useEffect(() => {
    if (autoFocus) refs.current[0]?.focus();
  }, [autoFocus]);

  function setAt(i: number, ch: string) {
    const chars = value.split("");
    while (chars.length < length) chars.push("");
    chars[i] = ch;
    const next = chars.join("").slice(0, length);
    onChange(next);
    if (next.length === length && !next.includes("") && onComplete) {
      onComplete(next);
    }
  }

  function handleChange(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\D/g, "");
    if (!v) {
      setAt(i, "");
      return;
    }
    // paste of multiple digits
    if (v.length > 1) {
      const next = (value + v).replace(/\D/g, "").slice(0, length);
      onChange(next);
      const idx = Math.min(next.length, length - 1);
      refs.current[idx]?.focus();
      if (next.length === length && onComplete) onComplete(next);
      return;
    }
    setAt(i, v);
    if (i < length - 1) refs.current[i + 1]?.focus();
  }

  function handleKey(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
  }

  return (
    <div className="flex items-center justify-between gap-2">
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          maxLength={1}
          value={value[i] ?? ""}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKey(i, e)}
          className={cn(
            "h-14 w-12 rounded-xl bg-elev-2 border border-subtle text-center text-2xl font-semibold mono-num",
            "outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-soft)]"
          )}
        />
      ))}
    </div>
  );
}
