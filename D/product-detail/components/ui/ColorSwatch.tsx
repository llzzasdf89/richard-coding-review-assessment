"use client";

interface ColorSwatchProps {
  colors: string[];
  colorMap: Record<string, string>;
  selected: string;
  availableColors: string[];
  onSelect: (color: string) => void;
}

export default function ColorSwatch({
  colors,
  colorMap,
  selected,
  availableColors,
  onSelect,
}: ColorSwatchProps) {
  return (
    <div className="flex gap-2.5 flex-wrap">
      {colors.map((color) => {
        const isActive = selected === color;
        const isAvailable = availableColors.includes(color);

        return (
          <button
            key={color}
            onClick={() => isAvailable && onSelect(color)}
            disabled={!isAvailable}
            title={`${color}${!isAvailable ? " (unavailable)" : ""}`}
            aria-label={`${color}${isActive ? ", selected" : ""}${!isAvailable ? ", unavailable" : ""}`}
            aria-pressed={isActive}
            className={`
              relative w-8 h-8 rounded-full transition-all duration-150
              ${isActive ? "ring-2 ring-offset-2 ring-zinc-900" : "ring-1 ring-zinc-200 hover:ring-zinc-400"}
              ${!isAvailable ? "opacity-30 cursor-not-allowed" : "cursor-pointer"}
            `}
            style={{ backgroundColor: colorMap[color] }}
          >
            {!isAvailable && (
              <span className="absolute inset-0 flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  className="text-zinc-400"
                >
                  <line
                    x1="4"
                    y1="16"
                    x2="16"
                    y2="4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
