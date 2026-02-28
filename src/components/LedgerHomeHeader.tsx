"use client";

import { useState, useRef, useEffect } from "react";
import type { LedgerAccount } from "@/lib/ledger";
import { LedgerAccountsSheet } from "./LedgerAccountsSheet";

type LedgerHomeHeaderProps = {
  accounts: LedgerAccount[];
  selectedAccountIndex: number;
  selectedUsdValue?: number | null;
  ethPrice?: number | null;
  onSelectAccount: (index: number) => void;
  onDisconnect: () => void;
};

export function LedgerHomeHeader({
  accounts,
  selectedAccountIndex,
  selectedUsdValue = null,
  ethPrice = null,
  onSelectAccount,
  onDisconnect,
}: LedgerHomeHeaderProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selected = accounts[selectedAccountIndex];
  const accountLabel = selected?.name ?? "Account 1";
  const address = selected?.address ?? null;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSheetOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopy = () => {
    if (address) void navigator.clipboard.writeText(address);
  };

  return (
    <header className="flex items-center justify-between px-4 py-3">
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="flex items-center gap-1.5 text-white hover:opacity-80"
          aria-label="Account menu"
          aria-expanded={sheetOpen}
        >
          <span className="text-sm font-medium">{accountLabel}</span>
          <svg
            className="h-4 w-4 shrink-0 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d="M6 9l6 6 6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <LedgerAccountsSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          accounts={accounts}
          selectedAccountIndex={selectedAccountIndex}
          selectedUsdValue={selectedUsdValue ?? null}
          ethPrice={ethPrice ?? null}
          onSelectAccount={(index) => {
            onSelectAccount(index);
            setSheetOpen(false);
          }}
          onDisconnect={onDisconnect}
        />
      </div>
      <div className="flex items-center gap-0.5">
        <button
          type="button"
          onClick={handleCopy}
          disabled={!address}
          className="rounded-lg p-2.5 text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-50"
          aria-label="Copy address"
        >
          <CopyIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="rounded-lg p-2.5 text-white/80 hover:bg-white/10 hover:text-white"
          aria-label="Menu"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      fill="currentColor"
      className={className}
    >
      <path d="M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
