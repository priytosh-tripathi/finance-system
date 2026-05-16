"use client";

import { motion } from "framer-motion";
import { Link2, BarChart3, Bell } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: Link2,
    title: "Connect your accounts",
    desc: "Link 120+ brokers, exchanges and wallets via secure read-only tokens.",
  },
  {
    n: "02",
    icon: BarChart3,
    title: "See it all, beautifully",
    desc: "Holdings, P&L, allocation and performance unified in a single dashboard.",
  },
  {
    n: "03",
    icon: Bell,
    title: "Stay in control",
    desc: "Set price, return and rebalance alerts. Export tax-ready reports in a click.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <div className="mb-12 max-w-2xl">
        <div className="text-xs uppercase tracking-[0.18em] text-[var(--primary)]/90">
          How it works
        </div>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          Three steps to total clarity.
        </h2>
      </div>
      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="aura-card p-6"
          >
            <div className="flex items-start justify-between">
              <div className="text-4xl font-semibold mono-num gradient-text">{s.n}</div>
              <s.icon className="text-[var(--primary)]" size={22} />
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
