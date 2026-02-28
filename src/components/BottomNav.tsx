"use client";

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-end justify-center pb-safe relative">
      <div
        className="absolute left-0 right-0 top-[1.3rem] border-t border-gray-600/30"
        aria-hidden
      />
      <div className="flex w-full max-w-lg items-end justify-around px-2 pb-[2.5rem] pt-3">
        <NavItem icon="home" label="Home" active />
        <NavItem icon="explore" label="Explore" />
        <NavItem icon="trade" label="Trade" primary />
        <NavItem icon="activity" label="Activity" />
        <NavItem icon="rewards" label="Rewards" />
      </div>
    </nav>
  );
}

function NavItem({
  icon,
  label,
  active,
  primary,
}: {
  icon: "home" | "explore" | "trade" | "activity" | "rewards";
  label: string;
  active?: boolean;
  primary?: boolean;
}) {
  const color = active ? "text-white" : "text-gray-500";

  if (primary) {
    return (
      <div className="flex flex-col items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00d26a] text-black shadow-lg">
          <TradeIcon className="h-7 w-7" />
        </div>
        <span className="mt-1.5 text-[10px] font-bold text-[#9EA3B1]">
          {label}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`flex flex-col items-center gap-1.5 ${color} hover:opacity-80`}
    >
      {icon === "home" && (
        <HomeIcon className="h-5 w-5" filled={active} />
      )}
      {icon === "explore" && <ExploreIcon className="h-5 w-5" />}
      {icon === "activity" && <ActivityIcon className="h-5 w-5" />}
      {icon === "rewards" && <RewardsIcon className="h-5 w-5" />}
      <span
        className={`text-[10px] font-bold ${icon === "home" ? "text-white" : "text-[#9EA3B1]"}`}
      >
        {label}
      </span>
    </button>
  );
}

function HomeIcon({
  className,
  filled,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z" />
    </svg>
  );
}

function ExploreIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="24px"
      viewBox="0 -960 960 960"
      width="24px"
      fill="#9EA3B1"
      className={className}
    >
      <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
    </svg>
  );
}

function TradeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function ActivityIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9EA3B1"
      strokeWidth="2.5"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function RewardsIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10.1401 7.38893L4.45223 3L3.36306 8.73L4.45223 12.5094L3 17.0202L4.45223 21.1653L8.44586 20.3119L11.5924 21.7749C12.6781 22.0898 13.29 22.0599 14.3758 21.7749L16.7962 20.3119L20.6688 21.1653L22 17.0202L20.6688 12.5094L22 8.73L20.6688 3L14.3758 7.38893H10.1401Z"
        stroke="#9EA3B1"
        strokeWidth="2"
      />
    </svg>
  );
}
