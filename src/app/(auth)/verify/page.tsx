"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { toast } from "sonner";
import { AuraLogo } from "@/components/brand/aura-logo";
import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";
import { maskPhone } from "@/lib/format";

export default function VerifyPage() {
  return (
    <Suspense fallback={<VerifySkeleton />}>
      <VerifyInner />
    </Suspense>
  );
}

function VerifySkeleton() {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center py-12 text-sm text-muted">
      Loading…
    </div>
  );
}

function VerifyInner() {
  const router = useRouter();
  const params = useSearchParams();
  const phone = params.get("phone") ?? "";

  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  async function verify(value: string) {
    if (value.length !== 6) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Welcome back, Aarav 👋", {
      description: "Logged in to demo workspace.",
    });
    router.push("/dashboard");
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-3 inline-flex w-fit items-center gap-1 text-sm text-muted transition hover:text-foreground"
      >
        <ChevronLeft size={16} /> Back
      </button>

      <div className="mb-5 flex justify-center">
        <AuraLogo size={48} />
      </div>

      <h1 className="text-center text-[26px] font-semibold tracking-tight">
        Verify it&apos;s you
      </h1>
      <p className="mt-2 text-center text-sm text-muted">
        Enter the 6-digit code we sent to{" "}
        <span className="text-foreground">{maskPhone(phone) || "your number"}</span>.
      </p>

      <div className="mt-7">
        <OtpInput value={code} onChange={setCode} onComplete={verify} autoFocus />
      </div>

      <Button
        size="lg"
        className="mt-6 w-full"
        disabled={code.length !== 6 || submitting}
        onClick={() => verify(code)}
      >
        {submitting ? "Verifying…" : "Verify & Continue"} <ArrowRight size={16} />
      </Button>

      <div className="mt-5 flex items-center justify-between text-xs">
        <span className="text-dim">
          Didn&apos;t get the code?{" "}
          {seconds > 0 ? (
            <span className="text-muted">Resend in 0:{seconds.toString().padStart(2, "0")}</span>
          ) : (
            <button
              type="button"
              className="text-[var(--primary)] hover:underline"
              onClick={() => {
                setSeconds(30);
                toast.success("New OTP sent");
              }}
            >
              Resend code
            </button>
          )}
        </span>
        <Link href="/login" className="text-muted hover:text-foreground">
          Use a different number
        </Link>
      </div>

      <p className="mt-7 rounded-xl border border-subtle bg-elev-2/60 px-3 py-2.5 text-center text-[11px] text-dim">
        🎭 Demo mode — any 6-digit code unlocks the dashboard.
      </p>
    </div>
  );
}
