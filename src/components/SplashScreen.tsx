"use client";

export function SplashScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1a1a1a]">
      <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#00d26a]/20 sm:h-32 sm:w-32">
        <LedgerLogo className="h-12 w-12 text-[#00d26a] sm:h-16 sm:w-16" />
      </div>
      <div
        className="mt-8 h-8 w-8 animate-spin rounded-full border-2 border-[#00d26a] border-t-transparent"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}

function LedgerLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm-1-17v4h2V5h-2zm0 6v6h2v-6h-2z" />
    </svg>
  );
}
