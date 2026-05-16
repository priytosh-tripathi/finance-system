"use client";

import { useState } from "react";
import Image from "next/image";
import { Bell, Search, Menu, X, Sliders } from "lucide-react";
import { Sidebar } from "@/components/app/sidebar";
import { user } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

export function Topbar() {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-7 md:py-6">
      <div className="flex items-center gap-3">
        <MobileSidebarButton />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight md:text-[28px]">
            Welcome Back, {user.name}!
          </h1>
          <p className="mt-1 text-sm text-muted">
            Here is your portfolio overview for today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 md:gap-3">
        <div className="relative hidden md:block">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-dim"
          />
          <input
            placeholder="Search assets..."
            className="h-10 w-[260px] rounded-full bg-elev-2 border border-subtle pl-9 pr-9 text-sm outline-none transition focus:border-[var(--primary)]"
          />
          <Sliders
            size={14}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-dim"
          />
        </div>

        <button
          aria-label="Notifications"
          className="relative grid h-10 w-10 place-items-center rounded-full border border-subtle bg-elev-2 transition hover:border-strong"
        >
          <Bell size={16} />
          <span className="absolute right-2 top-2 inline-flex h-2 w-2 rounded-full bg-negative ring-2 ring-[var(--bg)]" />
        </button>

        <button
          aria-label="Profile"
          className="relative h-10 w-10 overflow-hidden rounded-full"
        >
          <span className="absolute inset-0 ring-gradient" />
          <span className="absolute inset-[2px] overflow-hidden rounded-full bg-black">
            <Image
              src={user.avatar}
              alt={user.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
        </button>
      </div>
    </div>
  );
}

function MobileSidebarButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="grid h-10 w-10 place-items-center rounded-xl border border-subtle bg-elev-2 md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/60 transition-opacity",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        <aside
          className={cn(
            "absolute left-0 top-0 h-full transition-transform",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="relative h-full">
            <button
              className="absolute -right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-elev-2 border border-subtle"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <X size={14} />
            </button>
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </aside>
      </div>
    </>
  );
}
