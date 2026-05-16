"use client";

import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const tiers = [
  {
    name: "Free",
    price: "₹0",
    period: "/mo",
    desc: "For getting started with the basics.",
    features: ["Up to 2 connected accounts", "Daily price updates", "Basic dashboard"],
    cta: "Start free",
    href: "/login",
    highlight: false,
  },
  {
    name: "Premium",
    price: "₹999",
    period: "/mo",
    desc: "Everything a serious investor needs.",
    features: [
      "Unlimited connections",
      "Real-time prices & P&L",
      "Smart alerts & goals",
      "Tax-ready reports",
    ],
    cta: "Try Premium",
    href: "/login",
    highlight: true,
  },
  {
    name: "Wealth",
    price: "₹2,999",
    period: "/mo",
    desc: "For HNIs and family offices.",
    features: [
      "Multi-portfolio & entities",
      "Advisor seat access",
      "Custom reports & API",
      "Priority support",
    ],
    cta: "Talk to sales",
    href: "/login",
    highlight: false,
  },
];

export function PricingTeaser() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <div className="mb-12 max-w-2xl">
        <div className="text-xs uppercase tracking-[0.18em] text-[var(--primary)]/90">
          Pricing
        </div>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          Simple plans. Premium clarity.
        </h2>
        <p className="mt-3 text-muted">Switch or cancel anytime. Annual billing saves 20%.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.name} className="relative">
            {t.highlight && (
              <div
                aria-hidden
                className="absolute -inset-px rounded-[1.3rem] gradient-orange opacity-80 blur-[1px]"
              />
            )}
            <div
              className={cn(
                "relative aura-card flex h-full flex-col p-6",
                t.highlight && "border-transparent"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold tracking-wide">{t.name}</div>
                {t.highlight && (
                  <span className="inline-flex items-center gap-1 rounded-full gradient-orange px-2.5 py-0.5 text-[10px] font-semibold text-black">
                    <Sparkles size={10} /> Most popular
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-semibold mono-num">{t.price}</span>
                <span className="text-muted">{t.period}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{t.desc}</p>
              <ul className="mt-6 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="mt-0.5 text-[var(--primary)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href={t.href}>
                  <Button
                    className="w-full"
                    variant={t.highlight ? "primary" : "outline"}
                  >
                    {t.cta}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
