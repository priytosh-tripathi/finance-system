"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { portfolioSummary, user } from "@/lib/mock-data";
import { formatINR, formatPct } from "@/lib/format";

export function ProfileBalanceCard() {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const target = portfolioSummary.totalBalance;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayed(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const positive = portfolioSummary.changePct >= 0;

  return (
    <Card className="flex flex-col items-center p-6 text-center">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 16 }}
        className="relative h-32 w-32"
      >
        <span className="absolute inset-0 rounded-full ring-gradient" />
        <span className="absolute inset-[3px] overflow-hidden rounded-full bg-black">
          <Image
            src={user.avatar}
            alt={user.fullName}
            fill
            sizes="128px"
            className="object-cover"
          />
        </span>
      </motion.div>

      <div className="mt-5 text-sm text-muted">Total Balance</div>
      <div className="mt-1 text-[34px] font-bold mono-num gradient-text">
        {formatINR(displayed, { decimals: 0 })}
      </div>

      <Badge tone={positive ? "positive" : "negative"} className="mt-3">
        {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {formatPct(portfolioSummary.changePct)}
      </Badge>
    </Card>
  );
}
