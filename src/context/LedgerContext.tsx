"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useMemo,
  useEffect,
} from "react";
import type { LedgerAccount, LedgerConnectionState } from "@/lib/ledger";
import {
  connectLedgerAndDeriveAccounts,
  DEFAULT_ACCOUNT_COUNT,
} from "@/lib/ledger";

type LedgerContextValue = {
  state: LedgerConnectionState;
  connect: (accountCount?: number) => Promise<void>;
  disconnect: () => void;
  isConnecting: boolean;
  isConnected: boolean;
  accounts: LedgerAccount[];
  error: string | null;
};

const LedgerContext = createContext<LedgerContextValue | null>(null);

const STORAGE_KEY = "ledger_wallet_accounts";

function loadCachedAccounts(): LedgerAccount[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LedgerAccount[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function saveCachedAccounts(accounts: LedgerAccount[]) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // ignore
  }
}

function clearCachedAccounts() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function LedgerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LedgerConnectionState>(() => {
    const cached = loadCachedAccounts();
    if (cached?.length) {
      return { status: "connected", accounts: cached };
    }
    return { status: "disconnected" };
  });

  const connect = useCallback(async (accountCount = DEFAULT_ACCOUNT_COUNT) => {
    setState({ status: "connecting" });
    try {
      const accounts = await connectLedgerAndDeriveAccounts(accountCount);
      setState({ status: "connected", accounts });
      saveCachedAccounts(accounts);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to connect to Ledger";
      setState({ status: "error", message });
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({ status: "disconnected" });
    clearCachedAccounts();
  }, []);

  const value = useMemo<LedgerContextValue>(
    () => ({
      state,
      connect,
      disconnect,
      isConnecting: state.status === "connecting",
      isConnected: state.status === "connected",
      accounts: state.status === "connected" ? state.accounts : [],
      error: state.status === "error" ? state.message : null,
    }),
    [state, connect, disconnect]
  );

  return (
    <LedgerContext.Provider value={value}>{children}</LedgerContext.Provider>
  );
}

export function useLedger(): LedgerContextValue {
  const ctx = useContext(LedgerContext);
  if (!ctx) throw new Error("useLedger must be used within LedgerProvider");
  return ctx;
}
