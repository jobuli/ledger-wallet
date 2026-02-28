"use client";

import Image from "next/image";

const LEDGER_LOGO = "/icons/ledger-logo.png";

export function SplashScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
      <div className="relative flex h-24 w-24 items-center justify-center sm:h-32 sm:w-32">
        <Image
          src={LEDGER_LOGO}
          alt="Ledger"
          width={128}
          height={128}
          className="h-full w-full object-contain"
          priority
        />
      </div>
      <div
        className="mt-8 h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
