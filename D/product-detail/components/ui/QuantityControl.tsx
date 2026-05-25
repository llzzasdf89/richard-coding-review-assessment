"use client";

interface QuantityControlProps {
  value: number;
  max: number;
  onChange: (qty: number) => void;
  disabled?: boolean;
}

export default function QuantityControl({
  value,
  max,
  onChange,
  disabled = false,
}: QuantityControlProps) {
  const canDecrease = value > 1 && !disabled;
  const canIncrease = value < max && !disabled;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden">
        <button
          onClick={() => canDecrease && onChange(value - 1)}
          disabled={!canDecrease}
          aria-label="Decrease quantity"
          className="w-10 h-10 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <svg width="14" height="2" viewBox="0 0 14 2" fill="none">
            <rect width="14" height="2" rx="1" fill="currentColor" />
          </svg>
        </button>
        <span
          className="w-12 h-10 flex items-center justify-center text-sm font-medium text-zinc-900 border-x border-zinc-200"
          aria-live="polite"
          aria-label={`Quantity: ${value}`}
        >
          {value}
        </span>
        <button
          onClick={() => canIncrease && onChange(value + 1)}
          disabled={!canIncrease}
          aria-label="Increase quantity"
          className="w-10 h-10 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="6" width="2" height="14" rx="1" fill="currentColor" />
            <rect y="6" width="14" height="2" rx="1" fill="currentColor" />
          </svg>
        </button>
      </div>
      {value >= max && max > 0 && (
        <span className="text-xs text-amber-600 font-medium">Max reached</span>
      )}
    </div>
  );
}
