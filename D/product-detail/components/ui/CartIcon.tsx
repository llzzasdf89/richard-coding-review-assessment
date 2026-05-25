"use client";

interface CartIconProps {
  count: number;
}

export default function CartIcon({ count }: CartIconProps) {
  return (
    <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 bg-white text-sm text-zinc-600">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      <span>Cart</span>
      {count > 0 && (
        <span
          key={count}
          className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full bg-zinc-900 text-white text-[11px] font-semibold animate-bounce-once"
        >
          {count}
        </span>
      )}
    </div>
  );
}
