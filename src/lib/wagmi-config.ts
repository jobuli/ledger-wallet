import { createConfig, http, fallback } from "wagmi";
import { mainnet } from "viem/chains";
import { getMainnetRpcHttpUrl } from "@/lib/constants";

const primaryRpcUrl = getMainnetRpcHttpUrl();

export const config = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: primaryRpcUrl
      ? fallback([http(primaryRpcUrl), http()])
      : http(),
  },
  connectors: [],
});
