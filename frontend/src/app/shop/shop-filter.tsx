"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function ShopFilter({ categories, count }: { categories: string[]; count: number }) {
  const router = useRouter();
  const params = useSearchParams();
  const currentCategory = (params.get("category") ?? "All").toLowerCase();
  const currentSort = params.get("sort") ?? "featured";

  const setQuery = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value && value !== "All" && value !== "all" && !(key === "sort" && value === "featured")) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    router.push(`/shop${next.toString() ? `?${next.toString()}` : ""}`);
  };

  return (
    <div
      className="sticky border-b border-ink-900/[.06]"
      style={{
        top: 76,
        zIndex: 20,
        background: "rgba(251, 247, 239, 0.95)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <div className="container-x flex justify-between items-center flex-wrap gap-4 py-4">
        <div className="flex gap-1.5 flex-wrap">
          {categories.map((c) => {
            const slug = c === "All" ? "All" : c.toLowerCase();
            const active = currentCategory === slug.toLowerCase() || (c === "All" && (!params.get("category") || currentCategory === "all"));
            return (
              <button
                key={c}
                onClick={() => setQuery("category", c === "All" ? null : c.toLowerCase())}
                className="px-4 py-2 rounded-pill text-[13px] font-medium transition-all"
                style={{
                  background: active ? "#2c361a" : "transparent",
                  color: active ? "#fbf7ef" : "#3a3225",
                  border: active ? "none" : "1px solid rgba(28, 24, 16, 0.10)",
                }}
              >
                {c}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[13px] text-ink-500">{count} pieces</span>
          <select
            value={currentSort}
            onChange={(e) => setQuery("sort", e.target.value)}
            className="select"
            style={{ height: 38, width: "auto", paddingRight: 36 }}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price · Low to high</option>
            <option value="price-desc">Price · High to low</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>
    </div>
  );
}
