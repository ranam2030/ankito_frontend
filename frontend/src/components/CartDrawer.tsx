"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { renderArt } from "@/components/BambooArt";
import { Icon } from "@/components/Icons";
import { formatBDT } from "@/lib/format";
import { cartTotals, useCart } from "@/store/cart";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!isOpen || !mounted) return null;

  const { subtotal } = cartTotals(items);

  return (
    <div className="fixed inset-0 z-[90]">
      <div
        onClick={close}
        className="absolute inset-0 animate-fade-in"
        style={{ background: "rgba(28, 24, 16, 0.4)" }}
      />
      <aside
        className="absolute top-0 right-0 bottom-0 flex flex-col bg-cream-50 animate-slide-in-right"
        style={{ width: 440, maxWidth: "94vw", boxShadow: "-12px 0 40px rgba(28, 24, 16, 0.16)" }}
      >
        <div className="flex justify-between items-center border-b border-ink-900/[.06]" style={{ padding: "24px 28px" }}>
          <div>
            <div className="eyebrow">Your selection</div>
            <div className="display text-[28px] mt-1">Cart</div>
          </div>
          <button onClick={close} className="btn-ghost w-10 h-10 rounded-pill" aria-label="Close cart">
            <Icon.Close />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto" style={{ padding: "8px 28px" }}>
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-ink-700" style={{ padding: 48 }}>
              <div style={{ width: 88, height: 88, opacity: 0.6, marginBottom: 16 }}>
                {renderArt("Segment")}
              </div>
              <div className="font-display text-[22px] text-ink-900">Your cart is quiet.</div>
              <p className="text-sm mt-2 max-w-[240px]">Browse our handcrafted pieces — each one made with patience and care.</p>
              <Link onClick={close} href="/shop" className="btn btn-primary mt-6">
                Browse the shop <Icon.ArrowRight />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="grid gap-4 border-b border-ink-900/[.06] py-5"
                style={{ gridTemplateColumns: "84px 1fr auto" }}
              >
                <div className="bg-cream-100 rounded-[10px] p-2" style={{ width: 84, height: 84 }}>
                  {renderArt(item.product.art)}
                </div>
                <div>
                  <div className="font-display text-[17px] text-ink-900 leading-tight">{item.product.name}</div>
                  <div className="text-xs text-ink-500 mt-1">{item.product.category.name}</div>
                  <div className="flex items-center gap-1 mt-3">
                    <button
                      onClick={() => setQty(item.id, item.qty - 1)}
                      className="w-7 h-7 rounded-pill border border-ink-900/10 grid place-items-center"
                      aria-label="Decrease"
                    >
                      <Icon.Minus />
                    </button>
                    <span className="mono-num w-7 text-center text-sm font-semibold">{item.qty}</span>
                    <button
                      onClick={() => setQty(item.id, item.qty + 1)}
                      className="w-7 h-7 rounded-pill border border-ink-900/10 grid place-items-center"
                      aria-label="Increase"
                    >
                      <Icon.Plus />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col justify-between items-end">
                  <button onClick={() => remove(item.id)} className="text-ink-500 w-7 h-7 grid place-items-center" aria-label="Remove">
                    <Icon.Trash />
                  </button>
                  <div className="mono-num font-display text-[17px] font-semibold">
                    {formatBDT(item.product.price * item.qty)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="bg-cream-100 border-t border-ink-900/[.06]" style={{ padding: 28 }}>
            <div className="flex justify-between text-sm text-ink-700 mb-1.5">
              <span>Subtotal</span>
              <span className="mono-num">{formatBDT(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[13px] text-ink-500 mb-4">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <Link onClick={close} href="/cart" className="btn btn-secondary btn-block mb-2">
              View cart
            </Link>
            <Link onClick={close} href="/checkout" className="btn btn-primary btn-block btn-lg">
              Checkout · {formatBDT(subtotal)}
              <Icon.ArrowRight />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const toast = useCart((s) => s.toast);
  const setToast = useCart((s) => s.setToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast, setToast]);

  if (!toast) return null;
  return (
    <div
      key={toast.id}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 px-5 py-3 rounded-pill text-sm font-medium z-[100] flex items-center gap-2.5 animate-fade-up"
      style={{ background: "#2c361a", color: "#fbf7ef", boxShadow: "0 12px 24px -8px rgba(60, 40, 18, 0.18)" }}
    >
      <span
        className="w-[22px] h-[22px] rounded-pill grid place-items-center"
        style={{ background: "#94a06b", color: "#1f2611" }}
      >
        <Icon.Check />
      </span>
      {toast.message}
    </div>
  );
}
