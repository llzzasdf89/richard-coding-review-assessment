"use client";

interface EditionSelectorProps {
  editions: string[];
  selected: string;
  availableEditions: string[];
  onSelect: (edition: string) => void;
}

export default function EditionSelector({
  editions,
  selected,
  availableEditions,
  onSelect,
}: EditionSelectorProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {editions.map((edition) => {
        const isActive = selected === edition;
        const isAvailable = availableEditions.includes(edition);

        return (
          <button
            key={edition}
            onClick={() => isAvailable && onSelect(edition)}
            disabled={!isAvailable}
            aria-pressed={isActive}
            aria-label={`${edition}${isActive ? ", selected" : ""}${!isAvailable ? ", out of stock" : ""}`}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 border
              ${isActive
                ? "bg-zinc-900 text-white border-zinc-900"
                : isAvailable
                ? "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50"
                : "bg-zinc-50 text-zinc-300 border-zinc-100 line-through cursor-not-allowed"
              }
            `}
          >
            {edition}
          </button>
        );
      })}
    </div>
  );
}
