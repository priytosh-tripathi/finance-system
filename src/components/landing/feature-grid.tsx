"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  LineChart,
  Layers,
  BellRing,
  FileBarChart2,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Unified Portfolio",
    desc: "Crypto, stocks, mutual funds and cash — every asset in one beautiful view.",
  },
  {
    icon: LineChart,
    title: "Real-time P&L",
    desc: "Live prices, day change, XIRR, and absolute returns across every holding.",
  },
  {
    icon: Layers,
    title: "Multi-asset Allocation",
    desc: "Auto-balanced allocation insights and drift alerts to keep you on target.",
  },
  {
    icon: BellRing,
    title: "Smart Alerts",
    desc: "Threshold, breakout and goal-based alerts — across web, mobile and email.",
  },
  {
    icon: FileBarChart2,
    title: "Tax-ready Reports",
    desc: "Capital gains, dividends and harvested losses, exported in one click.",
  },
  {
    icon: ShieldCheck,
    title: "Bank-grade Security",
    desc: "Read-only API tokens, AES-256 encryption, SOC-2 controls and 2FA by default.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <div className="mb-12 max-w-2xl">
        <div className="text-xs uppercase tracking-[0.18em] text-[var(--primary)]/90">
          Why Aura
        </div>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          Built for serious investors,
          <br className="hidden md:inline" /> beautiful enough for everyone.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="aura-card group p-6 transition hover:border-strong"
          >
            <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] transition group-hover:scale-105">
              <f.icon size={20} />
            </div>
            <h3 className="text-lg font-semibold tracking-tight">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
