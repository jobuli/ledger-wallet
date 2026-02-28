/**
 * Ledger device connection and Ethereum address derivation.
 * Uses Web Bluetooth (BLE) for Ledger Nano X; works in mobile browsers and PWA.
 */

export const LEDGER_ETH_DERIVATION_BASE = "44'/60'/0'/0";
export const DEFAULT_ACCOUNT_COUNT = 5;

export type LedgerAccount = {
  address: string;
  index: number;
  name: string;
};

export type LedgerConnectionState =
  | { status: "disconnected" }
  | { status: "connecting" }
  | { status: "connected"; accounts: LedgerAccount[] }
  | { status: "error"; message: string };

/**
 * Connect to a Ledger device via Web Bluetooth and derive first N Ethereum accounts.
 * Requires: Ledger Nano X (BLE). User must have "Ethereum" app open on device (or we prompt).
 * Call only in browser (client component or useEffect).
 */
export async function connectLedgerAndDeriveAccounts(
  accountCount: number = DEFAULT_ACCOUNT_COUNT
): Promise<LedgerAccount[]> {
  if (typeof window === "undefined") {
    throw new Error("Ledger connection is only available in the browser");
  }

  const Transport = (await import("@ledgerhq/hw-transport-web-ble")).default;
  const Eth = (await import("@ledgerhq/hw-app-eth")).default;

  const transport = await Transport.create();
  try {
    const eth = new Eth(transport);
    const accounts: LedgerAccount[] = [];

    for (let i = 0; i < accountCount; i++) {
      const path = `${LEDGER_ETH_DERIVATION_BASE}/${i}`;
      const { address } = await eth.getAddress(path, false, false);
      const normalizedAddress = address.startsWith("0x") ? address : `0x${address}`;
      accounts.push({
        address: normalizedAddress,
        index: i,
        name: `Account ${i + 1}`,
      });
    }

    return accounts;
  } finally {
    await transport.close();
  }
}

/**
 * Check if Web Bluetooth is available (HTTPS or localhost, and feature support).
 */
export function isWebBluetoothAvailable(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & {
    bluetooth?: { requestDevice?: (o?: unknown) => Promise<unknown> };
  };
  return !!(
    nav.bluetooth &&
    typeof nav.bluetooth.requestDevice === "function"
  );
}
