"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart, cartTotals } from "@/store/cart";
import { Icon } from "./Icons";
import { Logo } from "./Logo";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/journal", label: "Journal" },
];

export function Header() {
  const items = useCart((s) => s.items);
  const open = useCart((s) => s.open);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const cartCount = mounted ? cartTotals(items).count : 0;

  return (
    <header
      className="sticky top-0 z-50 border-b border-ink-900/[.06]"
      style={{
        backgroundColor: "rgba(251, 247, 239, 0.92)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <div className="container-x flex items-center justify-between" style={{ height: 76 }}>
        <Link href="/" aria-label="Ankito home">
          <Logo />
        </Link>
        <nav className="flex gap-1">
          {NAV.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/shop" && (pathname?.startsWith("/shop") || pathname?.startsWith("/product")));
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-3.5 py-2 text-[13.5px] font-medium tracking-wide transition-colors"
                style={{ color: active ? "#2c361a" : "#3a3225" }}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-3.5 right-3.5 h-0.5 rounded-sm"
                    style={{ bottom: 2, background: "#a55428" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          <button className="btn-ghost rounded-pill h-10 px-3" aria-label="Search">
            <Icon.Search />
          </button>
          <button
            onClick={open}
            className="rounded-pill h-10 px-4 flex items-center gap-2 transition-all"
            style={{
              background: cartCount > 0 ? "#2c361a" : "transparent",
              color: cartCount > 0 ? "#fbf7ef" : "#1c1810",
            }}
            aria-label="Open cart"
          >
            <Icon.Cart />
            <span className="text-sm font-semibold">
              {cartCount > 0 ? `Cart · ${cartCount}` : "Cart"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
