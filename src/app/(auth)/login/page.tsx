"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { AuraLogo } from "@/components/brand/aura-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({
  cc: z.string().min(1),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .max(15, "Enter a valid phone number")
    .regex(/^\d+$/, "Digits only"),
});
type FormVals = z.infer<typeof schema>;

const codes = [
  { code: "+91", flag: "🇮🇳" },
  { code: "+1",  flag: "🇺🇸" },
  { code: "+44", flag: "🇬🇧" },
  { code: "+61", flag: "🇦🇺" },
  { code: "+971", flag: "🇦🇪" },
];

export default function LoginPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormVals>({
    resolver: zodResolver(schema),
    defaultValues: { cc: "+91", phone: "" },
  });
  // eslint-disable-next-line react-hooks/incompatible-library
  const cc = watch("cc");

  async function onSubmit(values: FormVals) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    toast.success("OTP sent", {
      description: `We sent a 6-digit code to ${values.cc} ${values.phone}`,
    });
    const params = new URLSearchParams({
      phone: values.cc + values.phone,
    });
    router.push(`/verify?${params.toString()}`);
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col">
      <div className="mb-6 flex justify-center">
        <AuraLogo size={52} />
      </div>
      <h1 className="text-center text-[26px] font-semibold tracking-tight">
        Welcome to <span className="gradient-text">Aura</span>
      </h1>
      <p className="mt-2 text-center text-sm text-muted">
        Enter your phone number to continue.
      </p>

      <form className="mt-7 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted">
            Phone number
          </label>
          <div className="flex gap-2">
            <div className="relative">
              <select
                aria-label="Country code"
                value={cc}
                onChange={(e) => setValue("cc", e.target.value)}
                className="h-11 appearance-none rounded-xl bg-elev-2 border border-subtle pl-3 pr-8 text-sm outline-none transition focus:border-[var(--primary)]"
              >
                {codes.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-dim"
              />
            </div>
            <Input
              type="tel"
              autoFocus
              inputMode="numeric"
              placeholder="98765 43210"
              {...register("phone")}
            />
          </div>
          {errors.phone && (
            <p className="mt-1.5 text-xs text-negative">{errors.phone.message}</p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Sending OTP…" : "Continue"} <ArrowRight size={16} />
        </Button>
      </form>

      <div className="my-7 flex items-center gap-3 text-xs text-dim">
        <div className="h-px flex-1 bg-[var(--border)]" />
        OR
        <div className="h-px flex-1 bg-[var(--border)]" />
      </div>

      <div className="space-y-2.5">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => toast.info("Mock provider — use phone for demo")}
        >
          <GoogleIcon /> Continue with Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => toast.info("Mock provider — use phone for demo")}
        >
          <AppleIcon /> Continue with Apple
        </Button>
      </div>

      <p className="mt-7 text-center text-xs text-dim">
        New to Aura?{" "}
        <span className="text-foreground">Just enter your number — we&apos;ll set you up.</span>
      </p>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.5h-1.9V20H24v8h11.3C33.7 32.2 29.3 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.7 2.9l5.7-5.7C33.9 6.3 29.2 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.9 0 19.5-7.8 19.5-19 0-1.3-.1-2.6-.4-4z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.6 16 18.9 12.5 24 12.5c2.9 0 5.6 1.1 7.7 2.9l5.7-5.7C33.9 6.3 29.2 4.5 24 4.5c-7.5 0-13.9 4.2-17.7 10.2z"
      />
      <path
        fill="#4CAF50"
        d="M24 43.5c5.2 0 9.9-1.8 13.5-4.7l-6.2-5.2c-2 1.5-4.6 2.4-7.3 2.4-5.3 0-9.7-3.3-11.3-7.9l-6.5 5C9.8 39.2 16.3 43.5 24 43.5z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H24v8h11.3c-.8 2.2-2.2 4.1-4 5.3l6.2 5.2c-.4.4 6.6-4.8 6.6-14.5 0-1.3-.1-2.6-.4-4z"
      />
    </svg>
  );
}
function AppleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.365 1.43c0 1.14-.39 2.21-1.17 3.05-.84.91-2.21 1.62-3.33 1.53-.13-1.1.41-2.21 1.18-3.06.86-.94 2.32-1.64 3.32-1.52zM20.5 17.36c-.55 1.27-.82 1.84-1.53 2.97-1 1.57-2.41 3.53-4.15 3.55-1.55.02-1.95-1.02-4.05-1.01-2.1.01-2.55 1.03-4.1 1.01-1.74-.02-3.07-1.79-4.08-3.36C-.34 16.45-.74 11.32 1.7 8.6c1.21-1.34 2.99-2.13 4.67-2.13 1.75 0 2.85 1 4.3 1 1.41 0 2.27-1 4.3-1 1.55 0 3.18.84 4.34 2.29-3.81 2.08-3.18 7.46.69 8.6z" />
    </svg>
  );
}
