"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import {
  User,
  Bell,
  Shield,
  Palette,
  Link2,
  CreditCard,
  ChevronRight,
  Save,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardSubtitle, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { user } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

type SectionId = "profile" | "notifications" | "security" | "appearance" | "connections" | "billing";

const sections: { id: SectionId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "profile",       label: "Profile",       icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security",      label: "Security",      icon: Shield },
  { id: "appearance",    label: "Appearance",    icon: Palette },
  { id: "connections",   label: "Connections",   icon: Link2 },
  { id: "billing",       label: "Billing",       icon: CreditCard },
];

export default function SettingsPage() {
  const [active, setActive] = useState<SectionId>("profile");

  return (
    <div className="space-y-5">
      <PageHeader
        title="Settings"
        subtitle="Manage your account, security and preferences."
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Side nav */}
        <Card className="p-3 xl:col-span-3 xl:self-start">
          <nav>
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(s.id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition",
                  active === s.id
                    ? "bg-white/[0.06] text-foreground"
                    : "text-muted hover:bg-white/[0.04] hover:text-foreground"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <s.icon size={16} />
                  {s.label}
                </span>
                <ChevronRight size={14} className="opacity-50" />
              </button>
            ))}
          </nav>
        </Card>

        {/* Content */}
        <div className="space-y-5 xl:col-span-9">
          {active === "profile" && <ProfileSection />}
          {active === "notifications" && <NotificationsSection />}
          {active === "security" && <SecuritySection />}
          {active === "appearance" && <AppearanceSection />}
          {active === "connections" && <ConnectionsSection />}
          {active === "billing" && <BillingSection />}
        </div>
      </div>
    </div>
  );
}

function ProfileSection() {
  return (
    <Card className="p-5 md:p-6">
      <CardTitle>Profile</CardTitle>
      <CardSubtitle className="mt-1">Your basic account info.</CardSubtitle>

      <div className="mt-6 flex items-center gap-5">
        <div className="relative h-20 w-20">
          <span className="absolute inset-0 rounded-full ring-gradient" />
          <span className="absolute inset-[3px] overflow-hidden rounded-full bg-black">
            <Image src={user.avatar} alt={user.fullName} fill sizes="80px" className="object-cover" />
          </span>
        </div>
        <div>
          <div className="text-base font-semibold">{user.fullName}</div>
          <div className="text-sm text-muted">{user.email}</div>
          <div className="mt-2 flex items-center gap-2">
            <Badge tone="primary">{user.tier}</Badge>
            <span className="text-xs text-dim">· Joined {user.joined}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Full name" defaultValue={user.fullName} />
        <Field label="Email" defaultValue={user.email} type="email" />
        <Field label="Phone" defaultValue="+91 98765 43210" />
        <Field label="Country" defaultValue="India" />
        <Field label="Base currency" defaultValue="INR (₹)" />
        <Field label="Timezone" defaultValue="Asia/Kolkata (IST)" />
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button onClick={() => toast.success("Profile saved")}>
          <Save size={14} /> Save changes
        </Button>
      </div>
    </Card>
  );
}

function NotificationsSection() {
  const items = [
    { title: "Price alerts", desc: "Get notified when assets hit your thresholds.", on: true },
    { title: "Daily summary", desc: "Morning digest of overnight market moves.", on: true },
    { title: "Goal milestones", desc: "Alerts when you hit goal checkpoints.", on: false },
    { title: "Tax season tips", desc: "Reminders for harvesting, ITR deadlines.", on: true },
    { title: "Product updates", desc: "Feature launches and changelogs.", on: false },
  ];
  return (
    <Card className="p-5 md:p-6">
      <CardTitle>Notifications</CardTitle>
      <CardSubtitle className="mt-1">Choose what we ping you about.</CardSubtitle>
      <ul className="mt-5 divide-y divide-[var(--border)]">
        {items.map((i) => (
          <li key={i.title} className="flex items-center justify-between py-4">
            <div>
              <div className="text-sm font-medium">{i.title}</div>
              <div className="text-xs text-muted">{i.desc}</div>
            </div>
            <Toggle defaultOn={i.on} />
          </li>
        ))}
      </ul>
    </Card>
  );
}

function SecuritySection() {
  return (
    <div className="space-y-5">
      <Card className="p-5 md:p-6">
        <CardTitle>Password</CardTitle>
        <CardSubtitle className="mt-1">Choose a strong, unique password.</CardSubtitle>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Current password" type="password" />
          <Field label="New password" type="password" />
        </div>
        <div className="mt-5 flex justify-end">
          <Button onClick={() => toast.success("Password updated")}>Update password</Button>
        </div>
      </Card>

      <Card className="p-5 md:p-6">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Two-factor Authentication</CardTitle>
            <CardSubtitle className="mt-1">Authenticator app · SMS fallback</CardSubtitle>
          </div>
          <Badge tone="positive">Enabled</Badge>
        </div>
        <p className="mt-3 text-sm text-muted">
          You&apos;ll be asked for a 6-digit code every time you sign in on a new device.
        </p>
        <div className="mt-4 flex gap-2">
          <Button variant="outline">Regenerate codes</Button>
          <Button variant="outline">Disable 2FA</Button>
        </div>
      </Card>

      <Card className="p-5 md:p-6">
        <CardTitle>Active Sessions</CardTitle>
        <CardSubtitle className="mt-1">Devices currently signed in.</CardSubtitle>
        <ul className="mt-4 divide-y divide-[var(--border)]">
          {[
            { device: "MacBook Pro · Chrome", loc: "Bengaluru, IN", time: "Active now", current: true },
            { device: "iPhone 15 · Safari",   loc: "Bengaluru, IN", time: "3h ago",     current: false },
            { device: "iPad · Aura App",      loc: "Mumbai, IN",    time: "2d ago",     current: false },
          ].map((s) => (
            <li key={s.device} className="flex items-center justify-between py-3.5">
              <div>
                <div className="text-sm font-medium flex items-center gap-2">
                  {s.device}
                  {s.current && <Badge tone="positive" className="text-[10px]">This device</Badge>}
                </div>
                <div className="text-xs text-dim">{s.loc} · {s.time}</div>
              </div>
              {!s.current && (
                <Button size="sm" variant="outline">
                  Revoke
                </Button>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function AppearanceSection() {
  const themes = [
    { id: "dark", label: "Aura Dark", desc: "Default · the signature look" },
    { id: "midnight", label: "Midnight", desc: "Cooler, blue-tinted dark" },
    { id: "light", label: "Light", desc: "Coming soon" },
  ];
  return (
    <Card className="p-5 md:p-6">
      <CardTitle>Appearance</CardTitle>
      <CardSubtitle className="mt-1">Pick the look that feels right.</CardSubtitle>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        {themes.map((t, i) => (
          <button
            key={t.id}
            type="button"
            disabled={t.id === "light"}
            className={cn(
              "rounded-xl border p-4 text-left transition",
              i === 0
                ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                : "border-subtle bg-elev-2 hover:border-strong",
              t.id === "light" && "opacity-60"
            )}
          >
            <div className="h-16 w-full rounded-lg bg-gradient-to-br from-[#0b0d12] via-[#12151c] to-[#171a22] mb-3 border border-subtle" />
            <div className="text-sm font-medium">{t.label}</div>
            <div className="text-xs text-muted">{t.desc}</div>
          </button>
        ))}
      </div>
    </Card>
  );
}

function ConnectionsSection() {
  const connections = [
    { name: "Zerodha", status: "Connected", last: "Synced 4m ago", tone: "positive" as const },
    { name: "Groww",   status: "Connected", last: "Synced 18m ago", tone: "positive" as const },
    { name: "Coinbase",status: "Connected", last: "Synced 1h ago",  tone: "positive" as const },
    { name: "HDFC Bank",status: "Reauth needed", last: "Failed 2h ago", tone: "negative" as const },
    { name: "Kuvera",  status: "Not connected", last: "—", tone: "neutral" as const },
  ];
  return (
    <Card className="p-5 md:p-6">
      <div className="flex items-start justify-between">
        <div>
          <CardTitle>Connections</CardTitle>
          <CardSubtitle className="mt-1">Brokers, banks and exchanges feeding Aura.</CardSubtitle>
        </div>
        <Button size="sm">+ Connect new</Button>
      </div>
      <ul className="mt-4 divide-y divide-[var(--border)]">
        {connections.map((c) => (
          <li key={c.name} className="flex items-center justify-between py-3.5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] text-xs font-bold">
                {c.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="text-sm font-medium">{c.name}</div>
                <div className="text-xs text-dim">{c.last}</div>
              </div>
            </div>
            <Badge tone={c.tone}>{c.status}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function BillingSection() {
  return (
    <div className="space-y-5">
      <Card className="p-5 md:p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <CardTitle>Your Plan</CardTitle>
            <CardSubtitle className="mt-1">You&apos;re on the Premium plan.</CardSubtitle>
          </div>
          <div className="flex items-center gap-3">
            <Badge tone="primary">Premium</Badge>
            <Button variant="outline">Manage</Button>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
          <Stat label="Monthly cost" value="₹999" />
          <Stat label="Renews on" value="Jun 16, 2026" />
          <Stat label="Seats" value="1" />
          <Stat label="Saved this year" value="₹1,824" tone="positive" />
        </div>
      </Card>

      <Card className="p-5 md:p-6">
        <CardTitle>Payment Method</CardTitle>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-subtle bg-elev-2 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-14 place-items-center rounded-lg bg-gradient-to-br from-[#f59e0b] to-[#fb923c] text-xs font-bold text-black">VISA</div>
            <div>
              <div className="text-sm font-medium">Visa ending in 4242</div>
              <div className="text-xs text-dim">Expires 08/2027</div>
            </div>
          </div>
          <Button variant="outline" size="sm">Update</Button>
        </div>
      </Card>
    </div>
  );
}

/* ---- tiny atoms ---- */

function Field({
  label,
  type = "text",
  defaultValue,
}: {
  label: string;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <Input type={type} defaultValue={defaultValue} />
    </label>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "positive";
}) {
  return (
    <div>
      <div className="text-xs text-muted">{label}</div>
      <div
        className={cn(
          "mt-1 text-base font-semibold mono-num",
          tone === "positive" && "text-positive"
        )}
      >
        {value}
      </div>
    </div>
  );
}

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setOn((s) => !s)}
      className={cn(
        "relative h-6 w-11 rounded-full border transition",
        on ? "bg-[var(--primary)] border-[var(--primary)]" : "bg-elev-2 border-subtle"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 grid h-5 w-5 place-items-center rounded-full bg-white shadow transition",
          on && "translate-x-5"
        )}
      />
    </button>
  );
}
