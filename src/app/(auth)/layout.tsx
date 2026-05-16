import type { ReactNode } from "react";
import Link from "next/link";
import { AuraWordmark } from "@/components/brand/aura-logo";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg opacity-90"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,158,11,0.35),transparent_70%)]"
      />

      {/* Top brand bar on desktop */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/">
          <AuraWordmark />
        </Link>
        <Link
          href="/"
          className="text-sm text-muted transition hover:text-foreground"
        >
          ← Back to home
        </Link>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-4 py-6 md:py-12">
        {/* Mobile device frame on desktop */}
        <div className="w-full md:rounded-[2.25rem] md:border md:border-strong md:bg-[#0a0c11] md:p-3 md:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
          <div className="md:rounded-[1.75rem] md:bg-[color:var(--bg)] md:p-1">
            {/* Notch */}
            <div className="mx-auto hidden h-6 w-32 rounded-b-2xl bg-black md:block" />
            <div className="px-5 pt-2 pb-8 md:px-6 md:pt-4">{children}</div>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-dim">
          By continuing you agree to our{" "}
          <Link href="#" className="text-muted hover:text-foreground">
            Terms
          </Link>{" "}
          &amp;{" "}
          <Link href="#" className="text-muted hover:text-foreground">
            Privacy Policy
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
