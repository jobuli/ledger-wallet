"use client";

import { useState, useEffect, useCallback } from "react";
import { useLedger } from "@/context/LedgerContext";
import { SplashScreen } from "@/components/SplashScreen";
import { ConnectLedgerScreen } from "@/components/ConnectLedgerScreen";
import { LedgerWalletScreen } from "@/components/LedgerWalletScreen";
import { PortfolioDataPreloader } from "@/components/PortfolioDataPreloader";

const SPLASH_DURATION_MS = 2200;

type View = "splash" | "connect" | "home";

export function AppFlow() {
  const [view, setView] = useState<View>("splash");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || view !== "splash") return;
    const t = setTimeout(() => {
      setView("connect");
    }, SPLASH_DURATION_MS);
    return () => clearTimeout(t);
  }, [mounted, view]);

  const handleConnected = useCallback(() => {
    setView("home");
  }, []);

  return (
    <>
      <PortfolioDataPreloader />
      {view === "splash" && <SplashScreen />}
      {view === "connect" && (
        <ConnectLedgerFlow onConnected={handleConnected} />
      )}
      {view === "home" && <LedgerWalletScreen />}
    </>
  );
}

function ConnectLedgerFlow({
  onConnected,
}: {
  onConnected: () => void;
}) {
  const { isConnected } = useLedger();
  useEffect(() => {
    if (isConnected) onConnected();
  }, [isConnected, onConnected]);
  return <ConnectLedgerScreen />;
}
