import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sustainability — Ankito",
  description:
    "How Ankito sources ethically, works with artisans, and keeps bamboo craft alive for future generations.",
};

const pillars = [
  {
    title: "Bamboo as a living choice",
    body: "Bamboo is the fastest-growing plant on Earth — some species grow over a metre a day. Unlike hardwood, it reaches harvest maturity in 3–5 years and regenerates from its root system without replanting. Every Ankito piece is made from Muli or Borak bamboo sourced from the Chittagong Hill Tracts, harvested under agreements that keep the root systems intact.",
  },
  {
    title: "Artisan-first sourcing",
    body: "We work directly with 47 craftspeople across 12 villages in Sylhet and Chittagong divisions. There are no middlemen. Artisans set their own pace, name a fair rate, and receive 65 % of the retail price of every item they produce. We cover materials and provide advance payment on confirmed orders so no maker has to fund their own inventory.",
  },
  {
    title: "Zero synthetic finishes",
    body: "Every Ankito product is finished with food-safe linseed or mustard oil — nothing synthetic, no lacquers, no plastic coatings. The natural patina that builds over time is a feature, not a flaw. It means each piece ages with you rather than degrading into landfill.",
  },
  {
    title: "Packaging without waste",
    body: "Orders ship in unbleached kraft paper, secured with natural jute twine. Box fillers are shredded bamboo offcuts from our own workshops — the same material we'd otherwise compost. We don't use bubble wrap, foam, or any single-use plastic. Every element of our packaging is compostable or recyclable.",
  },
  {
    title: "Carbon footprint",
    body: "Because bamboo absorbs CO₂ at 35 % higher rates than equivalent hardwood forests, our material sourcing is effectively carbon-negative at origin. Local delivery within Dhaka is handled by cycle-rickshaw couriers for orders under 3 kg. Inter-city shipments go via train freight where routes allow.",
  },
  {
    title: "Repair, not replace",
    body: "We offer a free lifetime repair service for structural issues — loose bindings, cracked bamboo, bent frames. Bring or ship a piece back to us at any time. If we can't repair it, we'll repurpose the materials into new offcut pieces sold at a discount. Nothing we make should end up in a landfill.",
  },
];

export default function SustainabilityPage() {
  return (
    <main>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(160deg, #2c361a 0%, #404d24 100%)",
          padding: "96px 0 80px",
          color: "#f5f0e6",
        }}
      >
        <div className="container-x" style={{ maxWidth: 760 }}>
          <div className="eyebrow mb-4" style={{ color: "#a6b87d" }}>
            Our commitment
          </div>
          <h1
            className="display"
            style={{ fontSize: "clamp(40px, 5.5vw, 68px)", fontWeight: 500, lineHeight: 1.02, marginBottom: 28 }}
          >
            Making things that don&apos;t cost the earth.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.75, color: "#c8d2a8", maxWidth: 640 }}>
            Bamboo has always been Bangladesh&apos;s most democratic material — cheap, fast, strong, and everywhere.
            We want to keep it that way, while making sure the people who shape it are paid and honoured for
            their skill.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: "#fbf7ef", padding: "56px 0", borderBottom: "1px solid rgba(28,24,16,0.08)" }}>
        <div className="container-x">
          <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            {[
              { num: "47", label: "Artisans paid directly" },
              { num: "12", label: "Villages supported" },
              { num: "65%", label: "Of retail price to makers" },
              { num: "0", label: "Plastic in our packaging" },
              { num: "3–5 yr", label: "Harvest cycle vs 80 yr timber" },
              { num: "100%", label: "Natural finishes" },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <div
                  className="mono-num display"
                  style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "#2c361a", lineHeight: 1 }}
                >
                  {num}
                </div>
                <div style={{ fontSize: 13, color: "#8a7a58", marginTop: 8, lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section style={{ padding: "80px 0 96px" }}>
        <div className="container-x" style={{ maxWidth: 800 }}>
          <div className="eyebrow mb-3">Six pillars</div>
          <h2 className="display text-[40px] mb-12" style={{ fontWeight: 500 }}>
            How we try to do it right.
          </h2>
          <div className="grid gap-10">
            {pillars.map(({ title, body }, i) => (
              <div key={title} style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: "0 28px" }}>
                <div
                  className="mono-num"
                  style={{ fontSize: 13, fontWeight: 700, color: "#a6b87d", paddingTop: 4, letterSpacing: "0.05em" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-display text-[22px] font-semibold mb-3" style={{ color: "#1c1810" }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: "#5a4f3a" }}>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "#f0ebe0",
          padding: "72px 0",
          borderTop: "1px solid rgba(28,24,16,0.08)",
        }}
      >
        <div className="container-x text-center" style={{ maxWidth: 560 }}>
          <div className="eyebrow mb-3">Shop the range</div>
          <h2 className="display text-[32px] mb-4" style={{ fontWeight: 500 }}>
            Every purchase is a vote for slow craft.
          </h2>
          <p style={{ fontSize: 15, color: "#5a4f3a", marginBottom: 32 }}>
            When you buy an Ankito piece, you&apos;re directly funding an artisan&apos;s livelihood and helping keep bamboo
            craft alive in Bangladesh.
          </p>
          <Link href="/shop" className="btn btn-primary btn-lg">
            Shop now
          </Link>
        </div>
      </section>
    </main>
  );
}
