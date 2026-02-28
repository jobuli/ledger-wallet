"use client";

import { formatToken, formatUSDCompact } from "@/lib/format";

type TokenRowProps = {
  name: string;
  symbol: string;
  balance: number;
  usdValue: number | null | undefined;
  priceError?: boolean;
  changePercent?: number | null;
};

export function TokenRow({
  name,
  symbol,
  balance,
  usdValue,
  priceError,
  changePercent,
}: TokenRowProps) {
  const balanceStr = formatToken(balance);
  const usdStr =
    priceError || usdValue == null || !Number.isFinite(usdValue)
      ? "No conversion rate available"
      : formatUSDCompact(usdValue);

  return (
    <div className="flex items-center gap-2 px-4 py-2 transition hover:bg-white/5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/10">
        <EthIcon className="h-6 w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-white">{name}</p>
        <p className="text-xs text-gray-400">
          {balanceStr} {symbol}
        </p>
      </div>
      <div className="text-right">
        <p
          className={`text-sm font-medium ${priceError ? "text-amber-400" : "text-white"}`}
        >
          {usdStr}
        </p>
        {changePercent != null && Number.isFinite(changePercent) ? (
          <p
            className={`mt-0.5 text-xs ${changePercent >= 0 ? "text-[#BAF24A]" : "text-red-400"}`}
          >
            {changePercent >= 0 ? "+" : ""}
            {changePercent.toFixed(2)}%
          </p>
        ) : (
          <p className="mt-0.5 text-xs text-gray-500">— 24h</p>
        )}
      </div>
    </div>
  );
}

function EthIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35zM12.056 0L4.59 12.223l7.466 4.385 7.405-4.35L12.056 0zM4.59 11.895l7.354 10.075V14.14L4.59 11.895zm13.858 0l-7.354 2.245v7.83L18.448 11.895z" />
    </svg>
  );
}
