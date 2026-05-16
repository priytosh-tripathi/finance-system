import type {
  Holding,
  PerfPoint,
  PerfRange,
  PortfolioSummary,
  SpotlightAsset,
  Transaction,
  WatchItem,
} from "./types";

export const user = {
  name: "Aarav",
  fullName: "Aarav Sharma",
  tier: "Premium Tier",
  email: "aarav.sharma@aura.finance",
  joined: "Apr 2024",
  avatar:
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=320&h=320&fit=crop&crop=faces&auto=format&q=80",
};

/* All ₹ amounts. Indian retail "premium" portfolio scale. */
export const portfolioSummary: PortfolioSummary = {
  totalBalance: 1282603,   // ₹12,82,603
  invested: 1467440,       // ₹14,67,440
  returns: -184837,        // ₹-1,84,837
  changePct: -12.59,
  todayPnl: -25840,        // ₹-25,840
  xirr: 14.3,
};

export const assetSpotlight: SpotlightAsset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 5331090, // ₹53.3L
    changePct: 2.45,
    gradient: "btc",
    spark: gen(28, 100, 0.18, 7),
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 286367, // ₹2.86L
    changePct: 1.82,
    gradient: "eth",
    spark: gen(28, 100, 0.15, 3),
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 12101, // ₹12.1K
    changePct: 5.67,
    gradient: "sol",
    spark: gen(28, 100, 0.22, 11),
  },
];

/* Performance series — INR scale. */
function buildPerf(range: PerfRange): PerfPoint[] {
  const cfg = {
    "24H": { n: 24, label: (i: number) => `${(i + 1).toString().padStart(2, "0")}:00` },
    "1W":  { n: 28, label: (i: number) => `D${Math.floor(i / 4) + 1}` },
    "1M":  { n: 30, label: (i: number) => `${i + 1}` },
    "1Y":  { n: 12, label: (i: number) =>
      ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i] },
  }[range];

  const base = 1_400_000; // 14L baseline
  const amp =
    range === "24H" ? 60_000 :
    range === "1W"  ? 120_000 :
    range === "1M"  ? 240_000 :
                      520_000;
  const seed = range === "24H" ? 3 : range === "1W" ? 7 : range === "1M" ? 11 : 19;

  const pts: PerfPoint[] = [];
  for (let i = 0; i < cfg.n; i++) {
    const f = i / (cfg.n - 1);
    const wave =
      Math.sin(f * Math.PI * 1.6 + seed * 0.3) * 0.6 +
      Math.sin(f * Math.PI * 3.1 + seed * 0.7) * 0.25 +
      Math.cos(f * Math.PI * 0.8) * 0.15;
    const drift = (f - 0.35) * -0.5;
    const v = base + amp * (wave + drift) + pseudoRand(i + seed) * amp * 0.05;
    pts.push({ t: cfg.label(i), v: Math.round(v) });
  }
  return pts;
}

export const performanceSeries: Record<PerfRange, PerfPoint[]> = {
  "24H": buildPerf("24H"),
  "1W":  buildPerf("1W"),
  "1M":  buildPerf("1M"),
  "1Y":  buildPerf("1Y"),
};

/* All ₹ values. Mix of Indian equities, MFs, crypto and cash. */
export const holdings: Holding[] = [
  // Crypto
  { symbol: "BTC", name: "Bitcoin", assetClass: "crypto", qty: 0.0982, avg: 4844000, ltp: 5331090, pnl: 47854,  pnlPct: 10.06 },
  { symbol: "ETH", name: "Ethereum", assetClass: "crypto", qty: 1.245,  avg: 259000,  ltp: 286367,  pnl: 34072,  pnlPct: 10.57 },
  { symbol: "SOL", name: "Solana",  assetClass: "crypto",  qty: 32.10,  avg: 10985,   ltp: 12101,   pnl: 35821,  pnlPct: 10.16 },

  // Indian equities
  { symbol: "RELIANCE", name: "Reliance Industries", assetClass: "stock", qty: 60,  avg: 2680,  ltp: 2942,  pnl: 15720,  pnlPct:  9.78 },
  { symbol: "TCS",      name: "Tata Consultancy",     assetClass: "stock", qty: 22,  avg: 3520,  ltp: 3905,  pnl:  8470,  pnlPct: 10.94 },
  { symbol: "HDFCBANK", name: "HDFC Bank",            assetClass: "stock", qty: 90,  avg: 1480,  ltp: 1612,  pnl: 11880,  pnlPct:  8.92 },
  { symbol: "INFY",     name: "Infosys",              assetClass: "stock", qty: 45,  avg: 1620,  ltp: 1442,  pnl: -8010,  pnlPct: -10.99 },
  { symbol: "ICICIBANK",name: "ICICI Bank",           assetClass: "stock", qty: 75,  avg: 1080,  ltp: 1218,  pnl: 10350,  pnlPct: 12.78 },
  { symbol: "ITC",      name: "ITC Ltd",              assetClass: "stock", qty: 250, avg: 412,   ltp: 458,   pnl: 11500,  pnlPct: 11.17 },

  // Mutual funds
  { symbol: "PPFCF",    name: "Parag Parikh Flexi Cap", assetClass: "mf",  qty: 1240.5, avg: 62.4, ltp: 71.8,  pnl: 11660,  pnlPct: 15.06 },
  { symbol: "MIRAEELS", name: "Mirae Asset Large Cap",  assetClass: "mf",  qty: 980,    avg: 108.6, ltp: 116.2, pnl:  7448,  pnlPct:  7.00 },
  { symbol: "AXISBLU",  name: "Axis Bluechip Direct",   assetClass: "mf",  qty: 1320,   avg: 52.8,  ltp: 49.4,  pnl: -4488,  pnlPct: -6.44 },

  // Cash
  { symbol: "CASH",     name: "Idle Cash",              assetClass: "cash", qty: 92000, avg: 1, ltp: 1, pnl: 0, pnlPct: 0 },
];

export const transactions: Transaction[] = [
  { id: "t1", type: "BUY",      title: "Bought SOL",         subtitle: "Today · 11:42 AM",     amount:  -69842,  date: "2026-05-16" },
  { id: "t2", type: "DIVIDEND", title: "ITC Dividend",       subtitle: "Today · 09:10 AM",     amount:    1875,  date: "2026-05-16" },
  { id: "t3", type: "SELL",     title: "Sold INFY",          subtitle: "Yesterday · 03:24 PM", amount:  158620,  date: "2026-05-15" },
  { id: "t4", type: "DEPOSIT",  title: "Bank Deposit",       subtitle: "Yesterday · 08:00 AM", amount:  207500,  date: "2026-05-15" },
  { id: "t5", type: "BUY",      title: "Bought ETH",         subtitle: "May 14 · 06:30 PM",    amount: -102920,  date: "2026-05-14" },
  { id: "t6", type: "WITHDRAW", title: "Withdraw to Bank",   subtitle: "May 13 · 11:00 AM",    amount:  -49800,  date: "2026-05-13" },
  { id: "t7", type: "BUY",      title: "Bought RELIANCE",    subtitle: "May 12 · 02:15 PM",    amount:  -88260,  date: "2026-05-12" },
  { id: "t8", type: "DIVIDEND", title: "HDFC Bank Dividend", subtitle: "May 10 · 09:00 AM",    amount:    2210,  date: "2026-05-10" },
];

export const watchlist: WatchItem[] = [
  { symbol: "BTC",       name: "Bitcoin",            price: 5331090, changePct:  2.45, spark: gen(20, 100, 0.18, 1) },
  { symbol: "ETH",       name: "Ethereum",           price:  286367, changePct:  1.82, spark: gen(20, 100, 0.15, 2) },
  { symbol: "SOL",       name: "Solana",             price:   12101, changePct:  5.67, spark: gen(20, 100, 0.22, 3) },
  { symbol: "RELIANCE",  name: "Reliance",           price:    2942, changePct:  0.92, spark: gen(20, 100, 0.10, 4) },
  { symbol: "TCS",       name: "TCS",                price:    3905, changePct:  3.10, spark: gen(20, 100, 0.20, 5) },
  { symbol: "INFY",      name: "Infosys",            price:    1442, changePct: -2.14, spark: gen(20, 100, 0.18, 6).reverse() },
  { symbol: "HDFCBANK",  name: "HDFC Bank",          price:    1612, changePct:  1.05, spark: gen(20, 100, 0.12, 7) },
  { symbol: "ITC",       name: "ITC",                price:     458, changePct: -0.42, spark: gen(20, 100, 0.14, 8).reverse() },
  { symbol: "ADANIENT",  name: "Adani Enterprises",  price:    3240, changePct:  4.21, spark: gen(20, 100, 0.22, 9) },
];

export const exchange = {
  from: { symbol: "BTC", balance: 0.0982,  amount: 0.0078 },
  to:   { symbol: "SOL", balance: 32.0982, amount: 3.437 },
};

/* ---- New slices for the additional pages ---- */

export interface AllocationSlice { name: string; value: number; color: string }
export const allocation: AllocationSlice[] = [
  { name: "Indian Equity",   value: 580_000, color: "#f59e0b" },
  { name: "Crypto",          value: 360_000, color: "#ec4899" },
  { name: "Mutual Funds",    value: 250_000, color: "#22c55e" },
  { name: "Cash",            value:  92_603, color: "#3b82f6" },
];

export interface SectorBreakdown { name: string; pct: number; color: string }
export const sectorBreakdown: SectorBreakdown[] = [
  { name: "Banking & Finance", pct: 26, color: "#f59e0b" },
  { name: "IT Services",       pct: 22, color: "#ec4899" },
  { name: "Energy & Oil",      pct: 14, color: "#22c55e" },
  { name: "Crypto",            pct: 18, color: "#a78bfa" },
  { name: "FMCG",              pct: 10, color: "#22d3ee" },
  { name: "Others",            pct: 10, color: "#6b7280" },
];

export interface MonthlyReturn { month: string; pct: number }
export const monthlyReturns: MonthlyReturn[] = [
  { month: "Jun '25", pct:  2.4 },
  { month: "Jul '25", pct: -1.2 },
  { month: "Aug '25", pct:  3.8 },
  { month: "Sep '25", pct:  1.1 },
  { month: "Oct '25", pct:  4.5 },
  { month: "Nov '25", pct: -2.8 },
  { month: "Dec '25", pct:  5.2 },
  { month: "Jan '26", pct:  1.9 },
  { month: "Feb '26", pct: -3.4 },
  { month: "Mar '26", pct:  2.1 },
  { month: "Apr '26", pct: -1.6 },
  { month: "May '26", pct: -2.3 },
];

export interface Goal { id: string; title: string; target: number; saved: number; deadline: string; color: string }
export const goals: Goal[] = [
  { id: "g1", title: "Emergency Fund",        target:  500_000, saved:  320_000, deadline: "Dec 2026", color: "#22c55e" },
  { id: "g2", title: "Home Down-Payment",     target: 4_000_000, saved: 1_180_000, deadline: "Jun 2028", color: "#f59e0b" },
  { id: "g3", title: "Child's Education",     target: 2_500_000, saved:   620_000, deadline: "Apr 2032", color: "#ec4899" },
  { id: "g4", title: "Europe Trip",           target:   400_000, saved:   245_000, deadline: "Oct 2026", color: "#22d3ee" },
];

export interface MarketIndex { name: string; value: number; changePct: number; spark: number[] }
export const indices: MarketIndex[] = [
  { name: "NIFTY 50",       value: 22_840.5, changePct:  0.62, spark: gen(24, 100, 0.10, 21) },
  { name: "SENSEX",         value: 75_120.4, changePct:  0.45, spark: gen(24, 100, 0.10, 22) },
  { name: "BANK NIFTY",     value: 48_920.1, changePct: -0.31, spark: gen(24, 100, 0.12, 23).reverse() },
  { name: "NIFTY IT",       value: 33_410.7, changePct:  1.84, spark: gen(24, 100, 0.14, 24) },
  { name: "CRYPTO 50",      value:    482.6, changePct:  3.20, spark: gen(24, 100, 0.20, 25) },
];

export interface NewsItem { id: string; title: string; source: string; time: string; tag: "market" | "crypto" | "company" }
export const newsFeed: NewsItem[] = [
  { id: "n1", title: "RBI holds repo rate steady, signals dovish tilt for FY27",       source: "Mint",          time: "12m ago", tag: "market" },
  { id: "n2", title: "Reliance Jio crosses 500M subscribers, pushes 5G premium plans",   source: "Economic Times", time: "1h ago",  tag: "company" },
  { id: "n3", title: "Bitcoin reclaims ₹53L as ETF inflows hit record highs",            source: "CoinDesk",       time: "2h ago",  tag: "crypto"  },
  { id: "n4", title: "Infosys cuts FY27 guidance; stock slips 11% intraday",             source: "Bloomberg",      time: "3h ago",  tag: "company" },
  { id: "n5", title: "Nifty IT outperforms on weak rupee, TCS leads pack",               source: "Moneycontrol",   time: "5h ago",  tag: "market"  },
  { id: "n6", title: "SEBI tightens disclosure norms for SME IPOs",                      source: "Business Std.",  time: "6h ago",  tag: "market"  },
];

export interface Report { id: string; title: string; period: string; size: string; type: "PNL" | "TAX" | "DIVIDEND" | "STATEMENT" }
export const reports: Report[] = [
  { id: "r1", title: "Capital Gains Statement", period: "FY 2025-26", size: "248 KB", type: "TAX"      },
  { id: "r2", title: "Profit & Loss Summary",   period: "FY 2025-26", size: "192 KB", type: "PNL"      },
  { id: "r3", title: "Dividend Summary",        period: "FY 2025-26", size: " 84 KB", type: "DIVIDEND" },
  { id: "r4", title: "Holdings Statement",      period: "16 May 2026", size: "112 KB", type: "STATEMENT" },
  { id: "r5", title: "Transaction History",     period: "Apr–May 2026", size: "320 KB", type: "STATEMENT" },
  { id: "r6", title: "Capital Gains Statement", period: "FY 2024-25", size: "228 KB", type: "TAX"      },
];

/* ---------- helpers ---------- */
function pseudoRand(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}
function gen(n: number, base: number, vol: number, seed: number): number[] {
  const out: number[] = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v += (pseudoRand(i + seed) - 0.5) * base * vol;
    v = Math.max(base * 0.6, Math.min(base * 1.4, v));
    out.push(Math.round(v * 100) / 100);
  }
  return out;
}
