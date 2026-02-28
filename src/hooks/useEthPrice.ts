"use client";

import { useQuery } from "@tanstack/react-query";

const COINBASE_ETH_TICKER_URL =
  "https://api.exchange.coinbase.com/products/ETH-USD/ticker";
const COINBASE_ETH_CANDLES_URL =
  "https://api.exchange.coinbase.com/products/ETH-USD/candles?granularity=3600";
const POLL_MS = 60_000;

type EthMarketData = {
  price: number;
  changePercent1h: number | null;
};

async function fetchEthMarketData(): Promise<EthMarketData> {
  const [tickerRes, candlesRes] = await Promise.all([
    fetch(COINBASE_ETH_TICKER_URL),
    fetch(COINBASE_ETH_CANDLES_URL),
  ]);
  if (!tickerRes.ok) throw new Error("ETH ticker failed");
  const tickerData = (await tickerRes.json()) as { price?: string };
  const price = Number.parseFloat(tickerData?.price ?? "0");
  if (!Number.isFinite(price) || price <= 0) throw new Error("Invalid ETH price");

  let changePercent1h: number | null = null;
  if (candlesRes.ok) {
    const candles = (await candlesRes.json()) as Array<
      [number, number, number, number, number, number]
    >;
    if (Array.isArray(candles) && candles.length >= 2) {
      const prevClose = candles[1][4];
      const currentClose = candles[0][4];
      if (
        Number.isFinite(prevClose) &&
        prevClose > 0 &&
        Number.isFinite(currentClose)
      ) {
        changePercent1h = ((currentClose - prevClose) / prevClose) * 100;
      }
    }
  }

  return { price, changePercent1h };
}

export function useEthPrice() {
  const query = useQuery({
    queryKey: ["eth-market"],
    queryFn: fetchEthMarketData,
    refetchInterval: POLL_MS,
    staleTime: POLL_MS - 1000,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
  });
  const data = query.data;
  return {
    price: data?.price,
    changePercent1h: data?.changePercent1h ?? null,
    isError: query.isError,
    refetch: query.refetch,
  };
}
