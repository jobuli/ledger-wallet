"use client";

function BuyIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SwapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M7 16V4M7 4l4 4M7 4L3 8M17 8v12M17 20l-4-4M17 20l4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReceiveIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M6.34315 17.6568L17.6569 6.34314"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
      />
      <path
        d="M5.89898 7.26729L5.89898 16.5627C5.89814 16.7649 5.93732 16.9653 6.01443 17.1523C6.09137 17.3394 6.20465 17.5093 6.34768 17.6523C6.4907 17.7953 6.66062 17.9086 6.84767 17.9856C7.03471 18.0627 7.23513 18.1019 7.4373 18.101L16.7327 18.101"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ACTIONS = [
  { label: "Buy", Icon: BuyIcon },
  { label: "Swap", Icon: SwapIcon },
  { label: "Send", Icon: SendIcon },
  { label: "Receive", Icon: ReceiveIcon },
] as const;

export function ActionButtons() {
  return (
    <div className="grid grid-cols-4 gap-2">
      {ACTIONS.map(({ label, Icon }) => (
        <button
          key={label}
          type="button"
          className="flex flex-col items-center justify-center gap-1 rounded-lg bg-[#222326] py-3.5 text-white transition hover:bg-[#252b33]"
        >
          <Icon
            className={label === "Send" ? "h-5 w-5 rotate-45" : "h-5 w-5"}
          />
          <span className="text-xs font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
}
