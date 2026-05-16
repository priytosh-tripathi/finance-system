"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Activity,
  PieChart,
  FileText,
  Settings,
  LayoutGrid,
  Plus,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { AuraWordmark } from "@/components/brand/aura-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: BarChart3 },
  { href: "/dashboard/markets", label: "Markets", icon: Activity },
  { href: "/dashboard/analytics", label: "Analytics", icon: PieChart },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
];

const preferences = [{ href: "/dashboard/settings", label: "Settings", icon: Settings }];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <aside className="flex h-full w-[248px] flex-col bg-sidebar border-r border-subtle">
      <div className="px-5 py-5">
        <AuraWordmark />
      </div>

      <nav className="px-3 pt-2">
        {nav.map((item) => {
          const active = path === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "relative mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active
                  ? "gradient-orange text-black font-semibold shadow-[0_8px_24px_-12px_rgba(245,158,11,0.6)]"
                  : "text-muted hover:bg-white/[0.04] hover:text-foreground"
              )}
            >
              <item.icon size={18} strokeWidth={active ? 2.4 : 1.8} />
              {item.label}
            </Link>
          );
        })}

        <div className="mt-6 mb-2 px-3 text-[10px] uppercase tracking-[0.18em] text-dim">
          Preferences
        </div>
        {preferences.map((item) => {
          const active = path === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active
                  ? "bg-white/[0.06] text-foreground"
                  : "text-muted hover:bg-white/[0.04] hover:text-foreground"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4 pb-4">
        <Button className="w-full" size="md">
          <Plus size={16} /> Deposit Funds
        </Button>
        <div className="mt-3 flex items-center justify-between px-1 text-muted">
          <button className="inline-flex items-center gap-2 text-xs hover:text-foreground">
            <HelpCircle size={14} /> Help Center
          </button>
          <Link href="/" className="inline-flex items-center text-xs hover:text-foreground" aria-label="Sign out">
            <LogOut size={14} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
