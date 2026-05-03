"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { renderArt } from "@/components/BambooArt";
import { Icon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/api";
import { formatBDT } from "@/lib/format";
import { useCart } from "@/store/cart";

export function ProductView({ product, related }: { product: Product; related: Product[] }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>("details");

  const onAdd = () => {
    add(product, qty);
    open();
  };

  const onBuyNow = () => {
    add(product, qty);
    router.push("/checkout");
  };

  const inStock = product.stock > 0;

  return (
    <main className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="container-x" style={{ paddingTop: 24 }}>
        <nav className="text-[13px] text-ink-500 flex gap-2">
          <Link href="/" className="hover:text-ink-900">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-ink-900">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category.slug}`} className="hover:text-ink-900">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-ink-900">{product.name}</span>
        </nav>
      </div>

      {/* Detail layout */}
      <section style={{ padding: "32px 0 64px" }}>
        <div className="container-x">
          <div className="grid gap-12" style={{ gridTemplateColumns: "1.1fr 1fr" }}>
            {/* Gallery */}
            <div>
              <div
                className="bg-cream-100 rounded-2xl relative overflow-hidden"
                style={{ aspectRatio: "1/1", padding: 64, border: "1px solid rgba(28, 24, 16, 0.06)" }}
              >
                {product.badge && (
                  <div
                    className="absolute z-10 px-3 py-1.5 rounded-pill text-[11px] font-bold tracking-wider"
                    style={{
                      top: 20,
                      left: 20,
                      background: product.badge === "New" ? "#a55428" : product.badge === "Limited" ? "#2c361a" : "#fbf7ef",
                      color: product.badge === "Bestseller" ? "#2c361a" : "#fbf7ef",
                    }}
                  >
                    {product.badge.toUpperCase()}
                  </div>
                )}
                {renderArt(product.art)}
              </div>
              <div className="grid gap-3 mt-3" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-cream-100 rounded-lg p-3 cursor-pointer transition-all"
                    style={{
                      aspectRatio: "1/1",
                      border: i === 0 ? "2px solid #2c361a" : "2px solid transparent",
                      opacity: i === 0 ? 1 : 0.55,
                    }}
                  >
                    {renderArt(product.art)}
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div style={{ paddingTop: 16 }}>
              <div className="eyebrow mb-2.5">{product.category.name}</div>
              <h1
                className="display mb-3"
                style={{ fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: 1.02, fontWeight: 500 }}
              >
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex gap-0.5" style={{ color: "#d99464" }}>
                  {[0, 1, 2, 3, 4].map((i) => <Icon.Star key={i} />)}
                </div>
                <span className="text-[13px] text-ink-700">4.9 (128 reviews)</span>
                <span className="text-[13px] text-ink-500">·</span>
                <span className={`text-[13px] font-semibold ${inStock ? "text-bamboo-600" : "text-terra-500"}`}>
                  {inStock ? `In stock · ${product.stock} available` : "Sold out"}
                </span>
              </div>
              <div className="flex items-baseline gap-3 mb-7">
                <div className="mono-num display" style={{ fontSize: 36, fontWeight: 600 }}>
                  {formatBDT(product.price)}
                </div>
                {product.compareAt && (
                  <div className="mono-num text-ink-300 line-through text-[18px]">
                    {formatBDT(product.compareAt)}
                  </div>
                )}
                <div className="badge badge-bamboo">Free shipping over ৳ 2,000</div>
              </div>

              <p className="text-[15px] text-ink-700 leading-relaxed mb-8" style={{ maxWidth: 520 }}>
                {product.description}
              </p>

              {/* Qty + actions */}
              <div className="flex items-center gap-3 mb-3" style={{ flexWrap: "wrap" }}>
                <div className="flex items-center bg-cream-100 rounded-pill" style={{ height: 52, padding: "0 6px" }}>
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 rounded-pill grid place-items-center text-ink-700"
                    aria-label="Decrease quantity"
                  >
                    <Icon.Minus />
                  </button>
                  <span className="mono-num w-10 text-center text-base font-semibold">{qty}</span>
                  <button
                    onClick={() => setQty(Math.min(product.stock || 99, qty + 1))}
                    className="w-10 h-10 rounded-pill grid place-items-center text-ink-700"
                    aria-label="Increase quantity"
                  >
                    <Icon.Plus />
                  </button>
                </div>
                <button onClick={onAdd} disabled={!inStock} className="btn btn-primary btn-lg flex-1">
                  Add to cart · {formatBDT(product.price * qty)}
                </button>
                <button onClick={onBuyNow} disabled={!inStock} className="btn btn-accent btn-lg" style={{ flex: 1 }}>
                  Buy now <Icon.ArrowRight />
                </button>
              </div>
              <div className="text-[13px] text-ink-500 mt-3 flex items-center gap-2">
                <Icon.Truck />
                Ships in 2–3 days from Dhaka. 14-day returns.
              </div>

              {/* Accordion */}
              <div style={{ marginTop: 36, borderTop: "1px solid rgba(28, 24, 16, 0.10)" }}>
                {[
                  { id: "details", title: "Details & dimensions", body: <ul className="list-none p-0 m-0">{product.details.map((d) => (<li key={d} className="text-[14px] text-ink-700 leading-relaxed py-1.5" style={{ borderBottom: "1px dashed rgba(28, 24, 16, 0.10)" }}>· {d}</li>))}</ul> },
                  { id: "care", title: "Care", body: <p className="text-[14px] text-ink-700 leading-relaxed">Keep away from prolonged direct sunlight. Wipe clean with a soft, slightly damp cloth. For wooden pieces, oil lightly with food-safe mineral oil every 4–6 weeks.</p> },
                  { id: "ship", title: "Shipping & returns", body: <p className="text-[14px] text-ink-700 leading-relaxed">Free shipping on orders over ৳ 2,000. Ships within 2–3 business days from Dhaka. 14-day returns on unused items in original packaging. <Link href="/shipping" className="text-bamboo-600 underline">Read full policy</Link>.</p> },
                ].map((s) => (
                  <div key={s.id} style={{ borderBottom: "1px solid rgba(28, 24, 16, 0.10)" }}>
                    <button
                      onClick={() => setOpenSection(openSection === s.id ? null : s.id)}
                      className="w-full flex justify-between items-center py-4 text-left font-display text-[18px] font-medium"
                    >
                      {s.title}
                      <span className="text-ink-500" style={{ transform: openSection === s.id ? "rotate(45deg)" : "none", transition: "transform 200ms" }}>
                        <Icon.Plus />
                      </span>
                    </button>
                    {openSection === s.id && <div className="pb-5 animate-fade-in">{s.body}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section style={{ padding: "48px 0 96px", borderTop: "1px solid rgba(28, 24, 16, 0.06)" }}>
          <div className="container-x">
            <div className="eyebrow mb-2">You might also like</div>
            <h2 className="display text-[36px] mb-8" style={{ fontWeight: 500 }}>From the {product.category.name.toLowerCase()} family</h2>
            <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
