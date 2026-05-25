"use client";
import { useState } from "react";

interface ProductImageProps {
  src: string;
  alt: string;
  isNew?: boolean;
  isSale?: boolean;
}

export default function ProductImage({
  src,
  alt,
  isNew,
  isSale,
}: ProductImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-square bg-zinc-50 rounded-2xl overflow-hidden">
      {/* Skeleton */}
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200 animate-pulse" />
      )}

      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 w-full h-full object-contain p-8 transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setLoaded(true)}
      />

      {/* Badges */}
      <div className="absolute top-4 left-4 flex flex-col gap-1.5">
        {isSale && (
          <span className="inline-block px-2.5 py-1 text-xs font-semibold bg-red-500 text-white rounded-md tracking-wide">
            SALE
          </span>
        )}
        {isNew && (
          <span className="inline-block px-2.5 py-1 text-xs font-semibold bg-zinc-900 text-white rounded-md tracking-wide">
            NEW
          </span>
        )}
      </div>
    </div>
  );
}
