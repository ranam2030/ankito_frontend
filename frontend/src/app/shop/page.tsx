import { ShopFilter } from "./shop-filter";
import { ProductCard } from "@/components/ProductCard";
import { safeListProducts } from "@/lib/data";
import { FALLBACK_CATEGORIES } from "@/lib/products";

export const revalidate = 60;

interface SearchParams {
  category?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "name";
}

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const category = searchParams.category ?? "All";
  const sort = searchParams.sort ?? "featured";
  const products = await safeListProducts({ category, sort });

  return (
    <main className="animate-fade-in">
      <section className="bg-cream-100" style={{ padding: "64px 0 48px" }}>
        <div className="container-x">
          <div className="eyebrow mb-3">The shop</div>
          <h1
            className="display mb-4"
            style={{ fontSize: 64, lineHeight: 1, fontWeight: 500 }}
          >
            Every piece, <span className="italic" style={{ color: "#a55428" }}>made well</span>.
          </h1>
          <p className="text-[17px] text-ink-700 leading-relaxed" style={{ maxWidth: 640 }}>
            Twelve handcrafted pieces, organized by where they live and how they&apos;re used. Stock is limited and changes with the seasons.
          </p>
        </div>
      </section>

      <ShopFilter categories={FALLBACK_CATEGORIES} count={products.length} />

      <section style={{ padding: "40px 0 64px" }}>
        <div className="container-x">
          {products.length === 0 ? (
            <div className="text-center text-ink-700" style={{ padding: 96 }}>
              <div className="display text-[28px]">Nothing in this corner just yet.</div>
              <p className="mt-3">Try another category, or come back next season.</p>
            </div>
          ) : (
            <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
