"use client";

import { useCallback } from "react";
import { useLedger } from "@/context/LedgerContext";
import { isWebBluetoothAvailable } from "@/lib/ledger";

export function ConnectLedgerScreen() {
  const { connect, isConnecting, error } = useLedger();

  const handleConnect = useCallback(() => {
    connect();
  }, [connect]);

  const bleAvailable = typeof window !== "undefined" && isWebBluetoothAvailable();

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24">
        <div className="mb-12 flex justify-center text-white">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#00d26a]/20 sm:h-24 sm:w-24">
            <LedgerLogo className="h-10 w-10 text-[#00d26a] sm:h-12 sm:w-12" />
          </div>
        </div>
        <h1 className="text-center text-xl font-semibold text-white sm:text-2xl">
          Connect your Ledger
        </h1>
        <p className="mt-3 max-w-sm text-center text-sm text-gray-400">
          Make sure Bluetooth is on and your Ledger Nano X is unlocked. Open the
          Ethereum app on your device.
        </p>

        {!bleAvailable && (
          <p className="mt-4 max-w-sm text-center text-sm text-amber-400">
            Web Bluetooth is not available. Use HTTPS or localhost and a
            supported browser (Chrome, Edge, or Opera).
          </p>
        )}

        {(error) && (
          <p className="mt-4 max-w-sm text-center text-sm text-amber-400">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleConnect}
          disabled={isConnecting || !bleAvailable}
          className="mt-8 w-full max-w-sm rounded-xl bg-[#00d26a] py-3.5 font-medium text-black transition hover:bg-[#00e676] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isConnecting ? (
            <span className="flex items-center justify-center gap-2">
              <span className="h-4 w-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
              Connecting…
            </span>
          ) : (
            "Connect with Bluetooth"
          )}
        </button>

        <p className="mt-6 text-center text-xs text-gray-500">
          Ledger Nano X only. Nano S/S+ use USB (desktop).
        </p>
      </div>
    </div>
  );
}

function LedgerLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm-1-17v4h2V5h-2zm0 6v6h2v-6h-2z" />
    </svg>
  );
}
