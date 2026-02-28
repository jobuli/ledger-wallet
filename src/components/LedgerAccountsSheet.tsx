"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import type { LedgerAccount } from "@/lib/ledger";
import { formatUSD } from "@/lib/format";

type LedgerAccountsSheetProps = {
  open: boolean;
  onClose: () => void;
  accounts: LedgerAccount[];
  selectedAccountIndex: number;
  selectedUsdValue: number | null;
  ethPrice: number | null;
  onSelectAccount: (index: number) => void;
  onDisconnect: () => void;
};

export function LedgerAccountsSheet({
  open,
  onClose,
  accounts,
  selectedAccountIndex,
  selectedUsdValue,
  ethPrice,
  onSelectAccount,
  onDisconnect,
}: LedgerAccountsSheetProps) {
  const [search, setSearch] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  const filtered = search.trim()
    ? accounts.filter((a) =>
        a.name.toLowerCase().includes(search.trim().toLowerCase())
      )
    : accounts;

  const getAccountUsdValue = (
    account: LedgerAccount,
    index: number
  ): number | null => {
    if (
      index === selectedAccountIndex &&
      selectedUsdValue != null &&
      Number.isFinite(selectedUsdValue)
    ) {
      return selectedUsdValue;
    }
    return null;
  };

  useEffect(() => {
    if (!open) return;
    const onEscape = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        aria-hidden
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-2xl bg-[#0d1117] shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ledger-accounts-sheet-title"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8 shrink-0">
              <Image
                src="/icons/ledger-logo.png"
                alt=""
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <h2
              id="ledger-accounts-sheet-title"
              className="text-lg font-semibold text-white"
            >
              Ledger accounts
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="shrink-0 px-4 pt-3 pb-2">
          <div className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2.5">
            <SearchIcon className="h-5 w-5 shrink-0 text-gray-500" />
            <input
              type="search"
              placeholder="Search accounts"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none"
              autoFocus
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-gray-500">
            Ethereum
          </p>
          <ul className="mt-2 space-y-0.5">
            {filtered.map((account) => {
              const index = accounts.indexOf(account);
              const isSelected = index === selectedAccountIndex;
              const usdVal = getAccountUsdValue(account, index);
              const displayValue =
                usdVal != null && Number.isFinite(usdVal)
                  ? formatUSD(usdVal)
                  : "—";
              return (
                <li key={`${account.address}-${index}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectAccount(index);
                      onClose();
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                      isSelected ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/10">
                      <EthIcon className="h-6 w-6 text-gray-300" />
                    </div>
                    <span
                      className={`min-w-0 flex-1 font-medium ${isSelected ? "text-white" : "text-gray-200"}`}
                    >
                      {account.name}
                    </span>
                    <span className="shrink-0 truncate text-xs text-gray-500 max-w-[100px]">
                      {account.address.slice(0, 6)}…{account.address.slice(-4)}
                    </span>
                    <span className="shrink-0 text-sm text-gray-300">
                      {displayValue}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => {
              onDisconnect();
              onClose();
            }}
            className="mt-6 w-full rounded-xl border border-red-500/50 bg-red-500/10 py-3.5 font-medium text-red-400 transition hover:bg-red-500/20"
          >
            Disconnect Ledger
          </button>
        </div>
      </div>
    </>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path
        d="M18 6L6 18M6 6l12 12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" strokeLinecap="round" />
    </svg>
  );
}

function EthIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35zM12.056 0L4.59 12.223l7.466 4.385 7.405-4.35L12.056 0zM4.59 11.895l7.354 10.075V14.14L4.59 11.895zm13.858 0l-7.354 2.245v7.83L18.448 11.895z" />
    </svg>
  );
}
