export function formatToken(balance: number): string {
  if (balance === 0) return "0.00";
  if (!Number.isFinite(balance)) return "0.00";
  const abs = Math.abs(balance);
  if (abs >= 1e12) return (balance / 1e12).toFixed(2) + "T";
  if (abs >= 1e9) return (balance / 1e9).toFixed(2) + "B";
  if (abs >= 1e6) return (balance / 1e6).toFixed(2) + "M";
  if (abs >= 1e3) return (balance / 1e3).toFixed(2) + "K";
  if (abs >= 1) return balance.toFixed(2);
  if (abs >= 0.01) return balance.toFixed(4);
  if (abs > 0) return balance.toFixed(6);
  return "0.00";
}

export function formatUSD(value: number): string {
  if (value === 0) return "$0.00";
  if (!Number.isFinite(value)) return "$0.00";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatUSDCompact(value: number): string {
  if (value === 0) return "$0.00";
  if (!Number.isFinite(value)) return "$0.00";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1e15) return `${sign}$${(value / 1e15).toFixed(2)}Q`;
  if (abs >= 1e12) return `${sign}$${(value / 1e12).toFixed(2)}T`;
  if (abs >= 1e9) return `${sign}$${(value / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}$${(value / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${sign}$${(value / 1e3).toFixed(2)}K`;
  return formatUSD(value);
}
