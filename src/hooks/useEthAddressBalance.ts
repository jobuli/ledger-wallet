"use client";

import { useBalance } from "wagmi";
import { mainnet } from "viem/chains";

export function useEthAddressBalance(ethAddress: `0x${string}` | null) {
  const result = useBalance({
    address: ethAddress ?? undefined,
    chainId: mainnet.id,
  });
  const balanceEth =
    result.data?.value != null
      ? Number(result.data.value) / 1e18
      : undefined;
  return {
    balance: balanceEth,
    isLoading: result.isLoading,
    isError: result.isError,
    refetch: result.refetch,
  };
}
