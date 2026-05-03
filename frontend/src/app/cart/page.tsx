"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { renderArt } from "@/components/BambooArt";
import { Icon } from "@/components/Icons";
import { formatBDT } from "@/lib/format";
import { cartTotals, useCart } from "@/store/cart";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="container-x" style={{ minHeight: "60vh" }} />;
  }

  const { subtotal, shipping, total, count } = cartTotals(items);
  const FREE_THRESHOLD = 200000;
  const remainingForFree = Math.max(0, FREE_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_THRESHOLD) * 100);

  if (items.length === 0) {
    return (
      <main className="container-x animate-fade-in" style={{ paddingTop: 80, paddingBottom: 96, textAlign: "center" }}>
        <div className="eyebrow mb-2">Your cart</div>
        <h1 className="display text-[56px]" style={{ fontWeight: 500 }}>It&apos;s quiet in here.</h1>
        <p className="text-ink-700 mt-4 max-w-md mx-auto">
          Browse our handcrafted pieces — each one made with patience, in collaboration with weavers across Bangladesh.
        </p>
        <Link href="/shop" className="btn btn-primary btn-lg mt-8">
          Browse the shop <Icon.ArrowRight />
        </Link>
      </main>
    );
  }

  return (
    <main className="container-x animate-fade-in" style={{ paddingTop: 56, paddingBottom: 96 }}>
      <div className="eyebrow mb-2">Your cart</div>
      <h1 className="display text-[48px] mb-2" style={{ fontWeight: 500 }}>
        {count} {count === 1 ? "piece" : "pieces"}, made with care.
      </h1>

      <div className="grid gap-12 mt-10" style={{ gridTemplateColumns: "1.5fr 1fr" }}>
        <div>
          {/* Free shipping nudge */}
          {remainingForFree > 0 ? (
            <div className="bg-cream-100 rounded-2xl p-5 mb-6 border border-ink-900/[.06]">
              <div className="text-[13px] text-ink-700 mb-2">
                Add <span className="font-semibold text-bamboo-700">{formatBDT(remainingForFree)}</span> more for free shipping.
              </div>
              <div className="h-1.5 rounded-pill bg-cream-300 overflow-hidden">
                <div
                  className="h-full rounded-pill transition-all"
                  style={{ width: `${progress}%`, background: "#556434" }}
                />
              </div>
            </div>
          ) : (
            <div
              className="rounded-2xl p-5 mb-6 flex items-center gap-3 text-[14px]"
              style={{ background: "#eef0e5", color: "#404d24", border: "1px solid #b9c098" }}
            >
              <Icon.Check />
              <span>Free shipping unlocked. ✨</span>
            </div>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-5 py-6"
              style={{ gridTemplateColumns: "120px 1fr auto", borderBottom: "1px solid rgba(28, 24, 16, 0.06)" }}
            >
              <div className="bg-cream-100 rounded-xl p-3" style={{ width: 120, height: 120 }}>
                {renderArt(item.product.art)}
              </div>
              <div>
                <div className="eyebrow text-[10px] mb-1">{item.product.category.name}</div>
                <Link href={`/product/${item.product.slug}`} className="font-display text-[20px] font-medium hover:underline">
                  {item.product.name}
                </Link>
                <div className="text-[13px] text-ink-500 mt-1">{item.product.short}</div>
                <div className="flex items-center gap-1 mt-4">
                  <button onClick={() => setQty(item.id, item.qty - 1)} className="w-8 h-8 rounded-pill border border-ink-900/10 grid place-items-center" aria-label="Decrease">
                    <Icon.Minus />
                  </button>
                  <span className="mono-num w-8 text-center text-sm font-semibold">{item.qty}</span>
                  <button onClick={() => setQty(item.id, item.qty + 1)} className="w-8 h-8 rounded-pill border border-ink-900/10 grid place-items-center" aria-label="Increase">
                    <Icon.Plus />
                  </button>
                  <button onClick={() => remove(item.id)} className="ml-3 text-ink-500 text-[13px] hover:text-terra-500 inline-flex items-center gap-1.5">
                    <Icon.Trash /> Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="mono-num font-display text-[20px] font-semibold">
                  {formatBDT(item.product.price * item.qty)}
                </div>
                <div className="text-[12px] text-ink-500 mt-1 mono-num">
                  {formatBDT(item.product.price)} each
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside>
          <div className="card p-7 sticky" style={{ top: 96 }}>
            <div className="font-display text-[24px] font-medium mb-5">Order summary</div>
            <div className="flex justify-between text-[14px] py-1.5">
              <span className="text-ink-700">Subtotal</span>
              <span className="mono-num font-semibold">{formatBDT(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[14px] py-1.5">
              <span className="text-ink-700">Shipping</span>
              <span className="mono-num font-semibold">{shipping === 0 ? "Free" : formatBDT(shipping)}</span>
            </div>
            <div
              className="flex justify-between font-display text-[22px] font-semibold mt-4 pt-4"
              style={{ borderTop: "1px solid rgba(28, 24, 16, 0.10)" }}
            >
              <span>Total</span>
              <span className="mono-num">{formatBDT(total)}</span>
            </div>
            <Link href="/checkout" className="btn btn-primary btn-lg btn-block mt-6">
              Proceed to checkout <Icon.ArrowRight />
            </Link>
            <Link href="/shop" className="btn btn-ghost btn-block mt-2 text-[13px]">
              <Icon.ArrowLeft /> Continue shopping
            </Link>
            <div className="text-[12px] text-ink-500 leading-relaxed mt-5 text-center">
              Tax included. Cash on delivery + online payment available at checkout.
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
