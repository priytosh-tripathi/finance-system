/**
 * INR currency + number formatters (Indian numbering — lakh / crore).
 */

export function formatINR(
  value: number,
  opts?: { decimals?: number; compact?: boolean; noSymbol?: boolean }
): string {
  const decimals = opts?.decimals ?? 2;
  if (opts?.compact) {
    const abs = Math.abs(value);
    const sign = value < 0 ? "-" : "";
    const sym = opts.noSymbol ? "" : "₹";
    if (abs >= 1_00_00_000) return `${sign}${sym}${(abs / 1_00_00_000).toFixed(2)}Cr`;
    if (abs >= 1_00_000) return `${sign}${sym}${(abs / 1_00_000).toFixed(2)}L`;
    if (abs >= 1_000) return `${sign}${sym}${(abs / 1_000).toFixed(2)}K`;
    return `${sign}${sym}${abs.toFixed(0)}`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: opts?.noSymbol ? "decimal" : "currency",
    currency: "INR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPct(value: number, decimals = 2): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(decimals)}%`;
}

export function maskPhone(phone: string): string {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) return phone;
  const last = digits.slice(-2);
  const cc = digits.length > 10 ? `+${digits.slice(0, digits.length - 10)} ` : "";
  return `${cc}•••• •••• ${last}`;
}
