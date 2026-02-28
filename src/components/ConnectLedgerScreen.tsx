"use client";

import { useCallback } from "react";
import Image from "next/image";
import { useLedger } from "@/context/LedgerContext";
import { isWebBluetoothAvailable } from "@/lib/ledger";

const LEDGER_LOGO = "/icons/ledger-logo.png";

export function ConnectLedgerScreen() {
  const { connect, isConnecting, error } = useLedger();

  const handleConnect = useCallback(() => {
    connect();
  }, [connect]);

  const bleAvailable = typeof window !== "undefined" && isWebBluetoothAvailable();

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24">
        <div className="mb-12 flex justify-center">
          <div className="relative h-20 w-20 sm:h-24 sm:w-24">
            <Image
              src={LEDGER_LOGO}
              alt="Ledger"
              width={96}
              height={96}
              className="h-full w-full object-contain"
            />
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
