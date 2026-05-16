export type AssetClass = "crypto" | "stock" | "mf" | "cash";

export type AssetGradient = "btc" | "eth" | "sol" | "violet" | "rose";

export interface SpotlightAsset {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
  gradient: AssetGradient;
  spark: number[];
}

export interface PortfolioSummary {
  totalBalance: number;
  invested: number;
  returns: number;
  changePct: number; // overall vs prior period
  todayPnl: number;
  xirr: number;
}

export interface PerfPoint {
  t: string; // label
  v: number;
}

export type PerfRange = "24H" | "1W" | "1M" | "1Y";

export interface Holding {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  qty: number;
  avg: number;
  ltp: number;
  pnl: number;
  pnlPct: number;
}

export type TxnType = "BUY" | "SELL" | "DIVIDEND" | "DEPOSIT" | "WITHDRAW";

export interface Transaction {
  id: string;
  type: TxnType;
  title: string;
  subtitle: string;
  amount: number;
  date: string;
}

export interface WatchItem {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
  spark: number[];
}
