"use client";

import Link from "next/link";
import { useState } from "react";
import { renderArt } from "@/components/BambooArt";
import { Icon } from "@/components/Icons";
import type { Product } from "@/lib/api";
import { formatBDT } from "@/lib/format";
import { useCart } from "@/store/cart";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const add = useCart((s) => s.add);
  const [hovered, setHovered] = useState(false);

  const badgeColors =
    product.badge === "New"
      ? { bg: "#a55428", fg: "#fbf7ef" }
      : product.badge === "Limited"
        ? { bg: "#2c361a", fg: "#fbf7ef" }
        : { bg: "#fbf7ef", fg: "#2c361a" }; // bestseller

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white rounded-2xl border overflow-hidden transition-all cursor-pointer"
      style={{
        borderColor: hovered ? "#c4ad82" : "rgba(28, 24, 16, 0.06)",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered
          ? "0 12px 24px -8px rgba(60, 40, 18, 0.18), 0 2px 4px rgba(60, 40, 18, 0.06)"
          : "0 1px 2px rgba(60, 40, 18, 0.08)",
      }}
    >
      <Link href={`/product/${product.slug}`}>
        <div
          className="relative"
          style={{
            aspectRatio: "1/1",
            background: "linear-gradient(160deg, #f5efe1 0%, #ede4cf 100%)",
            padding: 24,
          }}
        >
          {product.badge && (
            <div
              className="absolute z-10 px-2.5 py-1 rounded-pill text-[10px] font-bold tracking-wider"
              style={{ top: 14, left: 14, background: badgeColors.bg, color: badgeColors.fg }}
            >
              {product.badge.toUpperCase()}
            </div>
          )}
          <button
            onClick={(e) => e.preventDefault()}
            className="absolute z-10 w-9 h-9 rounded-pill grid place-items-center bg-white text-ink-500 transition-all"
            style={{
              top: 14,
              right: 14,
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(-4px)",
            }}
            aria-label="Save to wishlist"
          >
            <Icon.Heart />
          </button>
          <div
            className="w-full h-full transition-transform"
            style={{ transform: hovered ? "scale(1.05) rotate(-2deg)" : "scale(1)", transitionDuration: "480ms" }}
          >
            {renderArt(product.art)}
          </div>
        </div>
      </Link>

      <div style={{ padding: compact ? 16 : 20 }}>
        <div className="eyebrow text-[10px] mb-1.5">{product.category.name}</div>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display font-medium text-[19px] leading-tight mb-1.5">{product.name}</h3>
        </Link>
        <p className="text-[13px] text-ink-500 leading-snug mb-3.5" style={{ minHeight: 36 }}>
          {product.short}
        </p>
        <div className="flex justify-between items-center">
          <div className="mono-num font-display text-xl font-semibold">
            {formatBDT(product.price)}
            {product.compareAt && (
              <span className="ml-2 text-[13px] font-normal text-ink-300 line-through">
                {formatBDT(product.compareAt)}
              </span>
            )}
          </div>
          <button
            onClick={() => add(product)}
            className="w-9 h-9 rounded-pill grid place-items-center transition-all"
            style={{
              background: hovered ? "#2c361a" : "#ede4cf",
              color: hovered ? "#fbf7ef" : "#1c1810",
            }}
            aria-label={`Add ${product.name} to cart`}
          >
            <Icon.Plus />
          </button>
        </div>
      </div>
    </article>
  );
}
