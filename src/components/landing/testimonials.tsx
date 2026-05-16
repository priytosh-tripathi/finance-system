"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  {
    quote:
      "Aura replaced three spreadsheets and two apps. The dashboard is the prettiest one I've ever shipped to my team.",
    name: "Priya R.",
    role: "Founder · Lumen Capital",
  },
  {
    quote:
      "Finally a tracker that handles crypto, US stocks and mutual funds without losing my mind on currency conversion.",
    name: "Daniel K.",
    role: "Senior PM · Stripe",
  },
  {
    quote:
      "The XIRR calc alone is worth the upgrade. The tax export saved me a weekend of work.",
    name: "Aarav S.",
    role: "Indie investor",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <div className="mb-12 max-w-2xl">
        <div className="text-xs uppercase tracking-[0.18em] text-[var(--primary)]/90">
          Loved by investors
        </div>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          Trusted by 50,000+ portfolios.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="aura-card p-6"
          >
            <div className="flex items-center gap-0.5 text-[var(--primary)]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground/90">
              “{t.quote}”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full gradient-orange text-sm font-semibold text-black">
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs text-muted">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
