import { mainnet } from "viem/chains";

export const ETHEREUM_MAINNET_CHAIN_ID = mainnet.id;

export function getMainnetRpcHttpUrl(): string | null {
  const url =
    process.env.NEXT_PUBLIC_MAINNET_RPC_HTTP_URL ??
    process.env.VITE_PUBLIC_RPC_HTTP_URL_PROD;
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  return trimmed.length > 0 ? trimmed : null;
}
