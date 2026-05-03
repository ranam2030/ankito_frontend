import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-bamboo-800 text-cream-100 mt-24 pt-16 pb-8">
      <div className="container-x">
        <div className="grid gap-12 mb-12" style={{ gridTemplateColumns: "1.6fr 1fr 1fr 1fr" }}>
          <div>
            <div className="flex items-center gap-3 mb-5">
              <svg width="32" height="32" viewBox="0 0 48 48">
                <path
                  d="M 24 4 Q 8 14 12 30 Q 14 38 22 42 Q 36 38 40 22 Q 42 10 24 4 Z"
                  fill="#94a06b"
                  stroke="#d8dcc4"
                  strokeWidth="1.4"
                />
                <path d="M 14 28 Q 24 20 38 18" stroke="#d8dcc4" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              </svg>
              <div>
                <div className="font-display text-[22px] text-cream-50">Ankito</div>
                <div className="font-bn text-xs text-bamboo-200">অঙ্কিত</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-bamboo-200 max-w-xs">
              Handcrafted, eco-friendly bamboo products — made in collaboration with weavers and woodworkers across Bangladesh.
            </p>
          </div>
          <div>
            <div className="eyebrow text-bamboo-200 mb-3">Shop</div>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "All products", href: "/shop" },
                { label: "Tableware", href: "/shop?category=tableware" },
                { label: "Lighting", href: "/shop?category=lighting" },
                { label: "Decor", href: "/shop?category=decor" },
                { label: "Storage", href: "/shop?category=storage" },
              ].map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="text-sm text-cream-100 hover:text-cream-50">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow text-bamboo-200 mb-3">Brand</div>
            <ul className="flex flex-col gap-2.5">
              <li><Link href="/sustainability" className="text-sm text-cream-100 hover:text-cream-50">Sustainability</Link></li>
              <li><Link href="/journal" className="text-sm text-cream-100 hover:text-cream-50">Journal</Link></li>
            </ul>
          </div>
          <div>
            <div className="eyebrow text-bamboo-200 mb-3">Help</div>
            <ul className="flex flex-col gap-2.5">
              <li><Link href="/shipping" className="text-sm text-cream-100 hover:text-cream-50">Shipping</Link></li>
              <li><Link href="/returns" className="text-sm text-cream-100 hover:text-cream-50">Returns</Link></li>
              <li><Link href="/contact" className="text-sm text-cream-100 hover:text-cream-50">Contact</Link></li>
              <li><Link href="/faq" className="text-sm text-cream-100 hover:text-cream-50">FAQ</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 flex justify-between items-center text-bamboo-200 text-xs" style={{ borderTop: "1px solid rgba(216, 220, 196, 0.18)" }}>
          <div>© 2026 Ankito · Crafted in Bangladesh</div>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
