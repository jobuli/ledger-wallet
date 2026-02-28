"use client";

import { formatUSD } from "@/lib/format";

type PortfolioValueProps = {
  usdValue: number | null | undefined;
  priceError?: boolean;
  changeUsd?: number | null;
  changePercent?: number | null;
};

export function PortfolioValue({
  usdValue,
  priceError,
  changeUsd,
  changePercent,
}: PortfolioValueProps) {
  if (priceError) {
    return (
      <div className="px-4 py-6 text-left">
        <p className="text-2xl font-semibold text-white">
          No conversion rate available
        </p>
        <p className="mt-1 text-sm text-gray-400">
          Check your connection and try again
        </p>
      </div>
    );
  }

  const display =
    usdValue != null && Number.isFinite(usdValue) ? formatUSD(usdValue) : "$0.00";

  const showChange =
    (changeUsd != null && Number.isFinite(changeUsd)) ||
    (changePercent != null && Number.isFinite(changePercent));
  const isPositive = changePercent == null || changePercent >= 0;

  return (
    <div className="px-4 py-5 text-left">
      <p className="mt-1 text-4xl font-bold text-white">{display}</p>
      {showChange && (
        <p
          className={`mt-1 text-md ${isPositive ? "text-[#BAF24A]" : "text-red-400"}`}
        >
          {changeUsd != null &&
            Number.isFinite(changeUsd) &&
            changeUsd >= 0
            ? "+"
            : ""}
          {changeUsd != null && Number.isFinite(changeUsd)
            ? formatUSD(Math.abs(changeUsd))
            : ""}
          {changePercent != null && Number.isFinite(changePercent) && (
            <span className="ml-1">
              ({changePercent >= 0 ? "+" : ""}
              {changePercent.toFixed(2)}%)
            </span>
          )}
        </p>
      )}
    </div>
  );
}
