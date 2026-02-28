"use client";

import { useCallback, useState, useMemo } from "react";
import { useLedger } from "@/context/LedgerContext";
import { useEthPrice } from "@/hooks/useEthPrice";
import { useEthAddressBalance } from "@/hooks/useEthAddressBalance";
import { LedgerHomeHeader } from "@/components/LedgerHomeHeader";
import { PortfolioValue } from "@/components/PortfolioValue";
import { ActionButtons } from "@/components/ActionButtons";
import { TokenRow } from "@/components/TokenRow";
import { BottomNav } from "@/components/BottomNav";

export function LedgerWalletScreen() {
  const { accounts, disconnect } = useLedger();
  const [selectedAccountIndex, setSelectedAccountIndex] = useState(0);

  const {
    price: ethPrice,
    changePercent1h: ethChange,
    isError: ethPriceError,
    refetch: refetchEth,
  } = useEthPrice();

  const selectedAccount = accounts[selectedAccountIndex] ?? null;
  const ethAddress = selectedAccount
    ? (selectedAccount.address as `0x${string}`)
    : null;

  const {
    balance: ethBalance,
    isLoading: ethBalanceLoading,
    isError: ethBalanceError,
    refetch: refetchEthBalance,
  } = useEthAddressBalance(ethAddress);

  const quantity = useMemo(() => {
    if (!selectedAccount) return 0;
    if (!ethBalanceLoading && !ethBalanceError && ethBalance != null && Number.isFinite(ethBalance)) {
      return ethBalance;
    }
    return 0;
  }, [selectedAccount, ethBalance, ethBalanceLoading, ethBalanceError]);

  const { usdValue, changePercent, priceError } = useMemo(() => {
    if (!selectedAccount)
      return { usdValue: null, changePercent: null, priceError: true };
    const price = ethPrice;
    const change = ethChange;
    const error = ethPriceError;
    const value =
      price != null && Number.isFinite(quantity) ? quantity * price : null;
    return {
      usdValue: value,
      changePercent: change ?? null,
      priceError: error,
    };
  }, [selectedAccount, quantity, ethPrice, ethChange, ethPriceError]);

  const changeUsd =
    usdValue != null && changePercent != null && Number.isFinite(changePercent)
      ? (usdValue * changePercent) / 100
      : null;

  const handleRefresh = useCallback(async () => {
    await Promise.all([refetchEth(), refetchEthBalance()]);
  }, [refetchEth, refetchEthBalance]);

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#0d1117] text-gray-100 sm:h-screen">
      <LedgerHomeHeader
        accounts={accounts}
        selectedAccountIndex={selectedAccountIndex}
        selectedUsdValue={usdValue ?? undefined}
        ethPrice={ethPrice ?? undefined}
        onSelectAccount={setSelectedAccountIndex}
        onDisconnect={disconnect}
      />
      <main className="flex flex-1 flex-col pb-24">
        <PortfolioValue
          usdValue={usdValue}
          priceError={priceError}
          changeUsd={changeUsd}
          changePercent={changePercent}
        />
        <div className="px-4">
          <ActionButtons />
        </div>
        <section className="mt-4 px-2">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            Tokens
          </p>
          {selectedAccount && (
            <TokenRow
              name="Ethereum"
              symbol="ETH"
              balance={quantity}
              usdValue={usdValue}
              priceError={priceError}
              changePercent={changePercent}
            />
          )}
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
