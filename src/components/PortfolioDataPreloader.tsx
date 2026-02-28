"use client";

import { useEthPrice } from "@/hooks/useEthPrice";

export function PortfolioDataPreloader() {
  useEthPrice();
  return null;
}
