"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-subtle bg-elev p-10 md:p-16">
        <div className="absolute inset-0 -z-10 grid-bg opacity-60" />
        <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(245,158,11,0.4),transparent)]" />
        <div className="max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Step into the <span className="gradient-text-tri">Aura</span>.
          </h2>
          <p className="mt-4 text-muted">
            Open your free account in under a minute. Connect your first portfolio
            and watch the magic happen.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/login">
              <Button size="lg" className="px-7">
                Open App <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline">
                View Live Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
