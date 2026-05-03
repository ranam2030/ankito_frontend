import Link from "next/link";
import { BambooArt, renderArt } from "@/components/BambooArt";
import { Icon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { formatBDT } from "@/lib/format";
import { safeListProducts } from "@/lib/data";

export const revalidate = 60; // ISR: refresh every minute

export default async function HomePage() {
  const products = await safeListProducts();
  const featured = products.slice(0, 4);

  const categories = [
    { name: "Tableware", slug: "tableware", art: "Plate", count: "8 pieces" },
    { name: "Lighting", slug: "lighting", art: "Lamp", count: "5 pieces" },
    { name: "Decor", slug: "decor", art: "Vase", count: "12 pieces" },
    { name: "Storage", slug: "storage", art: "Basket", count: "6 pieces" },
  ];

  const value = [
    { I: Icon.Hand, t: "Hand-made", s: "Every piece begins with two hands and a knife." },
    { I: Icon.Leaf, t: "Plant-based finishes", s: "Beeswax, linseed, jute. Nothing synthetic." },
    { I: Icon.Truck, t: "Free shipping over ৳ 2,000", s: "Anywhere in Bangladesh, in 3–5 days." },
    { I: Icon.Shield, t: "1-year guarantee", s: "On craftsmanship — we'll repair or replace." },
  ];

  return (
    <main className="animate-fade-in">
      {/* HERO */}
      <section
        className="relative text-cream-50 overflow-hidden flex items-center"
        style={{
          background: "linear-gradient(180deg, #2c361a 0%, #404d24 60%, #556434 100%)",
          minHeight: "calc(100vh - 76px)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(216,220,196,0.05) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute top-0 bottom-0" style={{ left: -20, width: 80, opacity: 0.65 }}>
          <BambooArt.Pole tone="dark" />
        </div>
        <div className="absolute top-0 bottom-0" style={{ left: 60, width: 60, opacity: 0.4 }}>
          <BambooArt.Pole tone="light" />
        </div>
        <div className="absolute top-0 bottom-0" style={{ right: -10, width: 80, opacity: 0.55 }}>
          <BambooArt.Pole tone="dark" />
        </div>

        <div className="container-x relative z-[2]" style={{ paddingTop: 64, paddingBottom: 64 }}>
          <div className="grid items-center gap-16" style={{ gridTemplateColumns: "1.15fr 0.85fr" }}>
            <div className="animate-fade-up">
              <div
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-pill mb-8"
                style={{
                  background: "rgba(216, 220, 196, 0.12)",
                  border: "1px solid rgba(216, 220, 196, 0.25)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-terra-300" />
                <span className="eyebrow text-cream-100" style={{ fontSize: 11 }}>
                  Spring 2026 Collection
                </span>
              </div>
              <h1
                className="display text-cream-50 mb-7"
                style={{
                  fontSize: "clamp(48px, 7vw, 92px)",
                  lineHeight: 0.98,
                  fontWeight: 500,
                  letterSpacing: "-0.015em",
                }}
              >
                Patience,
                <br />
                <span className="italic" style={{ color: "#f0c8a8" }}>woven</span> into
                <br />
                everyday objects.
              </h1>
              <p className="text-[17px] leading-relaxed text-bamboo-200 mb-10" style={{ maxWidth: 480 }}>
                We make handcrafted bamboo pieces in collaboration with weavers and woodworkers across Bangladesh. Each one is finished slowly, by hand — never in a rush, never the same twice.
              </p>
              <div className="flex gap-3.5 flex-wrap">
                <Link href="/shop" className="btn btn-accent btn-lg">
                  Explore the collection <Icon.ArrowRight />
                </Link>
                <Link
                  href="/sustainability"
                  className="btn btn-lg"
                  style={{
                    background: "transparent",
                    color: "#fbf7ef",
                    boxShadow: "inset 0 0 0 1.5px rgba(216, 220, 196, 0.4)",
                  }}
                >
                  Read our story
                </Link>
              </div>

              <div
                className="flex gap-9 mt-16 pt-8"
                style={{ borderTop: "1px solid rgba(216, 220, 196, 0.18)" }}
              >
                {[
                  { n: "47", l: "Master artisans" },
                  { n: "12", l: "Villages across BD" },
                  { n: "100%", l: "Plant-based finishes" },
                ].map((s) => (
                  <div key={s.l}>
                    <div
                      className="mono-num font-display"
                      style={{ fontSize: 36, fontWeight: 500, color: "#f0c8a8", lineHeight: 1 }}
                    >
                      {s.n}
                    </div>
                    <div className="text-xs text-bamboo-200 mt-1.5 tracking-wide">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* hero composition */}
            <div className="relative" style={{ aspectRatio: "1/1.05" }}>
              <div
                className="absolute pointer-events-none"
                style={{
                  inset: -40,
                  background: "radial-gradient(circle, rgba(245, 214, 138, 0.25) 0%, transparent 65%)",
                }}
              />
              <div
                className="absolute bg-cream-50"
                style={{
                  inset: "8%",
                  borderRadius: 200,
                  padding: 32,
                  boxShadow: "0 40px 80px -20px rgba(0,0,0,0.5)",
                }}
              >
                <div className="animate-sway w-full h-full">
                  <BambooArt.Lamp />
                </div>
              </div>
              <div
                className="absolute bg-cream-50 text-ink-900 rounded-2xl"
                style={{
                  bottom: "8%",
                  left: "-4%",
                  padding: 16,
                  width: 200,
                  boxShadow: "0 12px 24px -8px rgba(60, 40, 18, 0.18)",
                  animation: "fadeUp 0.6s 0.4s cubic-bezier(0.2, 0, 0, 1) both",
                }}
              >
                <div className="flex gap-3 items-center">
                  <div className="w-12 h-12 bg-cream-100 rounded-lg p-1">
                    <BambooArt.Cup />
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold">Ranna Tumblers</div>
                    <div className="mono-num text-xs font-semibold" style={{ color: "#a55428" }}>
                      {formatBDT(68000)}
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute bg-terra-500 text-cream-50 rounded-pill"
                style={{
                  top: "6%",
                  right: "-2%",
                  padding: "10px 16px",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  animation: "fadeUp 0.6s 0.5s cubic-bezier(0.2, 0, 0, 1) both",
                }}
              >
                JUST DROPPED
              </div>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="absolute pointer-events-none"
          style={{ left: 0, right: 0, bottom: -1, width: "100%", height: 60 }}
        >
          <path d="M 0 60 Q 720 0 1440 60 L 1440 61 L 0 61 Z" fill="#fbf7ef" />
        </svg>
      </section>

      {/* VALUE STRIP */}
      <section style={{ padding: "56px 0 24px" }}>
        <div className="container-x">
          <div
            className="grid bg-cream-100 rounded-[20px]"
            style={{
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 8,
              padding: 32,
              border: "1px solid rgba(28, 24, 16, 0.06)",
            }}
          >
            {value.map((v, i) => (
              <div key={v.t} style={{ padding: "0 16px", borderLeft: i ? "1px solid rgba(28, 24, 16, 0.10)" : "none" }}>
                <div className="text-bamboo-600 mb-3"><v.I /></div>
                <div className="font-display text-[18px] font-semibold mb-1">{v.t}</div>
                <div className="text-[13px] text-ink-700 leading-relaxed">{v.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ padding: "64px 0" }}>
        <div className="container-x">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="eyebrow mb-2">Featured</div>
              <h2 className="display text-[52px]" style={{ lineHeight: 1, fontWeight: 500, maxWidth: 600 }}>
                Slow objects, made <span className="italic" style={{ color: "#a55428" }}>well</span>.
              </h2>
            </div>
            <Link href="/shop" className="btn btn-secondary">
              View all 12 pieces <Icon.ArrowRight />
            </Link>
          </div>
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY GRID */}
      <section className="bg-cream-100" style={{ padding: "64px 0" }}>
        <div className="container-x">
          <div className="text-center mb-10">
            <div className="eyebrow mb-2">Browse</div>
            <h2 className="display text-[44px]" style={{ fontWeight: 500 }}>By room, by ritual</h2>
          </div>
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
            {categories.map((c, i) => {
              const dark = i % 2 === 1;
              return (
                <Link
                  key={c.slug}
                  href={`/shop?category=${c.slug}`}
                  className="rounded-[20px] overflow-hidden relative transition-all hover:-translate-y-1 hover:shadow-deep"
                  style={{
                    background: dark ? "#2c361a" : "#fbf7ef",
                    color: dark ? "#fbf7ef" : "#1c1810",
                    padding: 28,
                    aspectRatio: "1 / 1.15",
                    border: dark ? "none" : "1px solid rgba(28, 24, 16, 0.06)",
                  }}
                >
                  <div className="absolute" style={{ right: -20, bottom: -20, width: "70%", opacity: 0.92 }}>
                    {renderArt(c.art)}
                  </div>
                  <div className="eyebrow mb-1.5" style={{ color: dark ? "#b9c098" : "#6b5d44" }}>
                    {c.count}
                  </div>
                  <div className="display text-[28px]" style={{ fontWeight: 500 }}>{c.name}</div>
                  <div className="absolute" style={{ bottom: 28, left: 28 }}>
                    <span
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold"
                      style={{ color: dark ? "#f0c8a8" : "#a55428" }}
                    >
                      Shop {c.name.toLowerCase()} <Icon.ArrowRight />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* STORY TEASER */}
      <section style={{ padding: "96px 0 32px" }}>
        <div className="container-x">
          <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: 80 }}>
            <div className="relative" style={{ aspectRatio: "1/1.1" }}>
              <div
                className="absolute inset-0 bg-bamboo-700 rounded-[20px] overflow-hidden"
              >
                <div className="absolute inset-0" style={{ opacity: 0.3 }}>
                  <BambooArt.Pole tone="dark" />
                </div>
                <svg viewBox="0 0 400 440" className="absolute inset-0 w-full h-full">
                  <rect x="20" y="280" width="360" height="14" fill="#8a754f" />
                  <rect x="20" y="294" width="360" height="120" fill="#6b5a3c" />
                  <rect x="60" y="240" width="120" height="40" rx="4" fill="#a89169" stroke="#3a3225" strokeWidth="1.5" />
                  <ellipse cx="120" cy="240" rx="60" ry="6" fill="#6b5a3c" />
                  <rect x="200" y="270" width="100" height="6" fill="#3a3225" />
                  <rect x="200" y="266" width="40" height="14" fill="#7d3e1c" />
                  {[0, 1, 2, 3, 4].map((i) => (
                    <rect
                      key={i}
                      x={220 + i * 16}
                      y={120 + i * 8}
                      width={140 - i * 6}
                      height="8"
                      fill={i % 2 ? "#c4ad82" : "#a89169"}
                      stroke="#3a3225"
                      strokeWidth="0.8"
                    />
                  ))}
                  <path
                    d="M 80 180 Q 70 200 90 230 Q 110 250 140 240 Q 160 230 170 220 L 175 200 Q 170 185 155 190 L 110 200 Q 95 190 80 180 Z"
                    fill="#d99464"
                    stroke="#7d3e1c"
                    strokeWidth="1.5"
                  />
                  {[100, 180, 260, 320].map((x, i) => (
                    <circle key={i} cx={x} cy={80 + i * 20} r="2" fill="#f5d68a" opacity="0.6" />
                  ))}
                </svg>
              </div>
              <div
                className="absolute bg-terra-500 text-cream-50 italic font-display rounded-2xl"
                style={{
                  bottom: -24,
                  right: -24,
                  padding: "20px 24px",
                  maxWidth: 220,
                  fontSize: 17,
                  lineHeight: 1.3,
                  boxShadow: "0 12px 24px -8px rgba(60, 40, 18, 0.18)",
                }}
              >
                &ldquo;The bamboo tells you when it&apos;s ready.&rdquo;
                <div
                  className="not-italic font-sans"
                  style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", marginTop: 8 }}
                >
                  — RAFIQ, MASTER WEAVER
                </div>
              </div>
            </div>
            <div>
              <div className="eyebrow mb-3">Our story</div>
              <h2
                className="display mb-6"
                style={{ fontSize: 56, lineHeight: 1, fontWeight: 500, maxWidth: 480 }}
              >
                A craft <span className="italic" style={{ color: "#404d24" }}>five generations</span> deep.
              </h2>
              <p className="text-base leading-relaxed text-ink-700 mb-4" style={{ maxWidth: 480 }}>
                Ankito — অঙ্কিত — means &ldquo;drawn by hand.&rdquo; We work with families who have shaped bamboo for as long as anyone can remember, paying fair wages and never asking them to rush.
              </p>
              <p className="text-base leading-relaxed text-ink-700 mb-8" style={{ maxWidth: 480 }}>
                Bamboo grows fast, captures carbon, and asks for nothing back. We think the things you live with should do the same.
              </p>
              <Link href="/sustainability" className="btn btn-primary">
                Read our full story <Icon.ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
