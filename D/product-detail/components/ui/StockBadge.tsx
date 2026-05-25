"use client";

import { StockStatus } from "@/lib/variantUtils";

interface StockBadgeProps {
  stock: number;
  status: StockStatus;
}

const CONFIG: Record<StockStatus, { label: (s: number) => string; classes: string; dot: string }> = {
  in: {
    label: (s) => `${s} in stock`,
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
  low: {
    label: (s) => `Only ${s} left`,
    classes: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  out: {
    label: () => "Out of stock",
    classes: "bg-red-50 text-red-600 border-red-200",
    dot: "bg-red-500",
  },
};

export default function StockBadge({ stock, status }: StockBadgeProps) {
  const { label, classes, dot } = CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${classes}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label(stock)}
    </span>
  );
}
