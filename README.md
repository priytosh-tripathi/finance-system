# Aura Finance — Mock Frontend

A modern, mock-only investment & wealth tracker frontend built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind v4**, **Recharts**, and **Framer Motion**.

Visual language is inspired by the “Aura Finance” reference design — warm orange primary, near-black canvas, vibrant per-asset gradient cards, and a signature multi-stop area chart.

> ⚠️ Demo-only: no backend, no real auth. All numbers live in `src/lib/mock-data.ts`. Any 6-digit OTP unlocks the dashboard.

## Getting started

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Routes

| Route        | What you’ll see                                       |
| ------------ | ----------------------------------------------------- |
| `/`          | Marketing landing (hero, features, pricing, footer)   |
| `/login`     | Mobile-first phone-number entry                       |
| `/verify`    | 6-digit OTP — accepts any digits → `/dashboard`       |
| `/dashboard` | The full Aura dashboard (sidebar, topbar, all widgets)|

## Project structure

```
src/
├─ app/
│  ├─ (marketing)/page.tsx     # Landing
│  ├─ (auth)/login/page.tsx    # Phone entry
│  ├─ (auth)/verify/page.tsx   # OTP
│  ├─ (app)/dashboard/page.tsx # Dashboard
│  ├─ layout.tsx
│  └─ globals.css              # Design tokens
├─ components/
│  ├─ brand/                   # Logo / wordmark
│  ├─ ui/                      # Hand-rolled kit (Button, Input, Card, PillTabs, Badge, OtpInput)
│  ├─ landing/                 # Marketing sections
│  ├─ app/                     # Sidebar + Topbar shell
│  └─ dashboard/               # All dashboard widgets
└─ lib/
   ├─ mock-data.ts             # All numbers live here
   ├─ types.ts
   ├─ format.ts
   └─ cn.ts
```

## Stack

- **Next.js 16** + Turbopack
- **TypeScript** (strict)
- **Tailwind CSS v4** (no config file — tokens in `globals.css` via `@theme inline`)
- **Recharts** for the performance area chart, sparklines, watchlist lines
- **Framer Motion** for hero / card entrance and balance count-up
- **react-hook-form + zod** for the login form
- **sonner** for toasts
- **lucide-react** for icons (with a few hand-rolled brand SVGs in `components/icons/`)

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run lint     # ESLint
```

## Where to plug real data

Everything renders from `src/lib/mock-data.ts`. Swap each export with a server call and the UI keeps working without changes.

- `portfolioSummary`   → `/api/portfolio/summary`
- `assetSpotlight`     → `/api/markets/spotlight`
- `performanceSeries`  → `/api/portfolio/performance?range=…`
- `holdings`           → `/api/portfolio/holdings`
- `transactions`       → `/api/portfolio/transactions`
- `watchlist`          → `/api/markets/watchlist`

## Notes

- Dark theme only (forced) — locked to keep the Aura aesthetic consistent.
- Responsive: 1440px is the reference layout, 1024px collapses to single column, ≤768px uses a slide-in sidebar.
- Recharts may emit harmless `width(-1) height(-1)` warnings during prerender; runtime measures correctly.
