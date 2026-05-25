"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Product } from "@/types/product";
import { getProduct, addToCart } from "@/lib/apiService";
import {
  getSku,
  getAllColors,
  getAllEditions,
  isColorAvailable,
  isEditionAvailableForColor,
  getBestEditionForColor,
  getStockStatus,
} from "@/lib/variantUtils";

import ProductImage from "@/components/product/ProductImage";
import ColorSwatch from "@/components/ui/ColorSwatch";
import EditionSelector from "@/components/ui/EditionSelector";
import QuantityControl from "@/components/ui/QuantityControl";
import StockBadge from "@/components/ui/StockBadge";
import FeedbackToast, { FeedbackType } from "@/components/ui/FeedbackToast";
import CartIcon from "@/components/ui/CartIcon";

type LoadState = "loading" | "error" | "loaded";

export default function ProductDetail() {
  // Data state
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [loadError, setLoadError] = useState("");
  const [product, setProduct] = useState<Product | null>(null);

  // Selection state
  const [color, setColor] = useState("Black");
  const [edition, setEdition] = useState("Standard");
  const [qty, setQty] = useState(1);

  // Cart state
  const [cartCount, setCartCount] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [feedback, setFeedback] = useState<{ type: FeedbackType; msg: string }>({
    type: null,
    msg: "",
  });
  const [descExpanded, setDescExpanded] = useState(false);

  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async () => {
    setLoadState("loading");
    setLoadError("");
    try {
      const p = await getProduct("P001");
      setProduct(p);
      setColor("Black");
      setEdition("Standard");
      setQty(1);
      setLoadState("loaded");
    } catch (e: unknown) {
      setLoadError(e instanceof Error ? e.message : "Unexpected error");
      setLoadState("error");
    }
  }, []);

  useEffect(() => {
    load();
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, [load]);

  // Derived values
  const sku = product ? getSku(product, color, edition) : undefined;
  const allColors = product ? getAllColors(product) : [];
  const allEditions = product ? getAllEditions(product) : [];
  const availableColors = product
    ? allColors.filter((c) => isColorAvailable(product, c))
    : [];
  const availableEditionsForColor = product
    ? allEditions.filter((e) => isEditionAvailableForColor(product, color, e))
    : [];
  const stockStatus = sku ? getStockStatus(sku.stock) : "out";
  const isOutOfStock = !sku || sku.stock === 0;
  const canAdd = !isOutOfStock && !addingToCart;

  const handleColorChange = (newColor: string) => {
    if (!product) return;
    const newEdition = getBestEditionForColor(product, newColor, edition);
    setColor(newColor);
    setEdition(newEdition);
    setQty(1);
  };

  const handleEditionChange = (newEdition: string) => {
    setEdition(newEdition);
    setQty(1);
  };

  const showFeedback = (type: FeedbackType, msg: string, duration = 4000) => {
    setFeedback({ type, msg });
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setFeedback({ type: null, msg: "" }), duration);
  };

  const handleAddToCart = async () => {
    if (!product || !sku || isOutOfStock || addingToCart) return;
    setAddingToCart(true);
    try {
      const res = await addToCart({ productId: product.productId, skuId: sku.skuId, quantity: qty });
      if (res.success && res.cartCount !== undefined) {
        setCartCount(res.cartCount);
        showFeedback("success", `${qty} item${qty > 1 ? "s" : ""} added to cart!`);
      } else {
        showFeedback("error", res.message || "Failed to add to cart.");
      }
    } catch {
      showFeedback("error", "Connection error. Please try again.");
    } finally {
      setAddingToCart(false);
    }
  };

  // ── Loading ──
  if (loadState === "loading") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-zinc-400">
        <div className="w-8 h-8 border-2 border-zinc-200 border-t-zinc-900 rounded-full animate-spin" />
        <p className="text-sm">Loading product…</p>
      </div>
    );
  }

  // ── Error ──
  if (loadState === "error" || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-400">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>
        <div>
          <p className="font-medium text-zinc-900 mb-1">Failed to load product</p>
          <p className="text-sm text-zinc-500 max-w-xs">{loadError}</p>
        </div>
        <button
          onClick={load}
          className="mt-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-700 transition-colors"
        >
          Try again
        </button>
      </div>
    );
  }

  // ── Loaded ──
  const imgSrc = product.images[color] ?? Object.values(product.images)[0];
  const isSale = edition === "Standard";
  const isNew = color === "Midnight Blue";

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
            Arcline Store
          </span>
        </div>
        <CartIcon count={cartCount} />
      </header>

      {/* Breadcrumb */}
      <nav className="text-xs text-zinc-400 mb-6 flex items-center gap-1.5">
        <span>Home</span>
        <span>›</span>
        <span>Headphones</span>
        <span>›</span>
        <span className="text-zinc-700">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Left: Image */}
        <div>
          <ProductImage src={imgSrc} alt={`${product.name} – ${color}`} isSale={isSale} isNew={isNew} />
          {/* Thumbnail row */}
          <div className="mt-3 flex gap-2">
            {Object.entries(product.images).map(([c, url]) => (
              <button
                key={c}
                onClick={() => handleColorChange(c)}
                className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  color === c ? "border-zinc-900" : "border-transparent opacity-60 hover:opacity-100"
                }`}
                aria-label={`View ${c} color`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={c} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col gap-6">
          {/* Brand + Name */}
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-zinc-400 uppercase mb-1.5">
              {product.brand}
            </p>
            <h1 className="text-2xl font-semibold text-zinc-900 leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Price + Stock */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-3xl font-semibold text-zinc-900">
              ${sku ? sku.price : "—"}
            </span>
            {isSale && sku && (
              <span className="text-base text-zinc-400 line-through">
                ${Math.round(sku.price * 1.15)}
              </span>
            )}
            {sku && <StockBadge stock={sku.stock} status={stockStatus} />}
          </div>

          <div className="h-px bg-zinc-100" />

          {/* Color */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2.5">
              Color —{" "}
              <span className="font-normal normal-case tracking-normal text-zinc-800">
                {color}
              </span>
            </label>
            <ColorSwatch
              colors={allColors}
              colorMap={product.colorMap}
              selected={color}
              availableColors={availableColors}
              onSelect={handleColorChange}
            />
          </div>

          {/* Edition */}
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2.5">
              Edition
            </label>
            <EditionSelector
              editions={allEditions}
              selected={edition}
              availableEditions={availableEditionsForColor}
              onSelect={handleEditionChange}
            />
          </div>

          {/* Quantity */}
          {!isOutOfStock && (
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2.5">
                Quantity
              </label>
              <QuantityControl
                value={qty}
                max={sku?.stock ?? 1}
                onChange={setQty}
                disabled={isOutOfStock}
              />
            </div>
          )}

          {/* Feedback */}
          {feedback.type && (
            <FeedbackToast type={feedback.type} message={feedback.msg} />
          )}

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={!canAdd}
            className={`
              w-full py-3.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200
              ${canAdd
                ? "bg-zinc-900 text-white hover:bg-zinc-700 active:scale-[0.98]"
                : isOutOfStock
                ? "bg-zinc-100 text-zinc-400 cursor-not-allowed"
                : "bg-zinc-200 text-zinc-500 cursor-not-allowed"
              }
            `}
          >
            {addingToCart
              ? "Adding to cart…"
              : isOutOfStock
              ? "Out of Stock"
              : `Add to Cart — $${sku ? sku.price * qty : "—"}`}
          </button>

          <div className="h-px bg-zinc-100" />

          {/* Description */}
          <div>
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
              About this product
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {descExpanded
                ? product.description
                : product.description.slice(0, 140) + "…"}
            </p>
            <button
              onClick={() => setDescExpanded((v) => !v)}
              className="mt-2 text-xs text-zinc-400 underline underline-offset-2 hover:text-zinc-700 transition-colors"
            >
              {descExpanded ? "Show less" : "Read more"}
            </button>
          </div>

          {/* Features row */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {[
              { icon: "🎧", label: "40mm drivers" },
              { icon: "🔋", label: "30hr battery" },
              { icon: "✈️", label: "Travel case" },
            ].map((f) => (
              <div
                key={f.label}
                className="flex flex-col items-center gap-1.5 p-3 bg-zinc-50 rounded-xl text-center"
              >
                <span className="text-lg">{f.icon}</span>
                <span className="text-xs text-zinc-500 font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
