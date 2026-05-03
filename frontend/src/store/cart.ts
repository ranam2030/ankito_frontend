"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/api";

interface CartItem {
  id: string;
  qty: number;
  product: Product;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  toast: { id: number; message: string } | null;
  add: (product: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  setToast: (msg: string | null) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      toast: null,
      add: (product, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          const items = existing
            ? state.items.map((i) =>
                i.id === product.id ? { ...i, qty: i.qty + qty } : i,
              )
            : [...state.items, { id: product.id, qty, product }];
          return {
            items,
            toast: { id: Date.now(), message: `${product.name} added to cart` },
          };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter((i) => i.id !== id)
              : s.items.map((i) => (i.id === id ? { ...i, qty } : i)),
        })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      setToast: (message) =>
        set({ toast: message ? { id: Date.now(), message } : null }),
    }),
    {
      name: "ankito-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const cartTotals = (items: CartItem[]) => {
  const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0);
  const FREE = 200000;
  const STD = 12000;
  const shipping = subtotal === 0 ? 0 : subtotal >= FREE ? 0 : STD;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    count: items.reduce((s, i) => s + i.qty, 0),
  };
};
