import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Journal — Ankito",
  description: "Stories from the workshop — bamboo craft, sustainable living, and the people behind Ankito.",
};

const posts = [
  {
    slug: "why-bamboo-cracks",
    category: "Craft",
    date: "March 2026",
    title: "Why bamboo cracks — and why that's not always a problem",
    excerpt:
      "A small split in a bamboo pole is a natural response to humidity changes. Here's what it means for your piece, and when to reach out to us.",
    readTime: "4 min",
  },
  {
    slug: "meet-roshida",
    category: "Artisans",
    date: "February 2026",
    title: "Meet Roshida: the basket-weaver keeping a 200-year tradition alive in Sylhet",
    excerpt:
      "Roshida Begum learned to weave at seven. At 54, she now trains six apprentices from her courtyard in Golapganj. We spent two days with her.",
    readTime: "7 min",
  },
  {
    slug: "bamboo-vs-plastic",
    category: "Sustainability",
    date: "January 2026",
    title: "Bamboo vs plastic kitchen tools: an honest comparison",
    excerpt:
      "We're obviously biased. So we tried to be as rigorous as possible: durability tests, cost-per-use, and what actually happens at end of life.",
    readTime: "6 min",
  },
  {
    slug: "caring-for-bamboo",
    category: "How-to",
    date: "December 2025",
    title: "How to care for your bamboo pieces — the complete guide",
    excerpt:
      "Light, water, oils, and storage. Most bamboo care advice online is wrong. Here's what we've learned from two decades of working with the material.",
    readTime: "5 min",
  },
  {
    slug: "history-of-bamboo-craft",
    category: "Culture",
    date: "November 2025",
    title: "4,000 years of bamboo craft in South Asia",
    excerpt:
      "Bamboo architecture, musical instruments, kitchen tools — the material has been central to South Asian life for millennia. A brief, partial history.",
    readTime: "9 min",
  },
  {
    slug: "harvest-season",
    category: "Behind the scenes",
    date: "October 2025",
    title: "Harvest season in the Chittagong Hill Tracts",
    excerpt:
      "October marks the start of the dry season — the best time to cut bamboo for craft. We followed our sourcing team into the hills.",
    readTime: "5 min",
  },
];

const categoryColors: Record<string, string> = {
  Craft: "#2c361a",
  Artisans: "#a55428",
  Sustainability: "#556434",
  "How-to": "#8a7a58",
  Culture: "#c4ad82",
  "Behind the scenes": "#404d24",
};

export default function JournalPage() {
  const [featured, ...rest] = posts;

  return (
    <main>
      {/* Header */}
      <section style={{ padding: "72px 0 56px", borderBottom: "1px solid rgba(28,24,16,0.08)" }}>
        <div className="container-x" style={{ maxWidth: 720 }}>
          <div className="eyebrow mb-3">The Ankito journal</div>
          <h1
            className="display"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 500, lineHeight: 1.04, marginBottom: 20 }}
          >
            Stories from the workshop.
          </h1>
          <p style={{ fontSize: 16, color: "#5a4f3a", lineHeight: 1.7 }}>
            Craft notes, artisan profiles, care guides, and honest essays on material culture.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section style={{ padding: "56px 0 0" }}>
        <div className="container-x">
          <Link
            href={`/journal/${featured.slug}`}
            className="block rounded-2xl overflow-hidden transition-all"
            style={{
              background: "#2c361a",
              color: "#f5f0e6",
              padding: "56px 64px",
              marginBottom: 64,
            }}
          >
            <div
              className="inline-block px-3 py-1 rounded-pill text-[11px] font-bold tracking-widest mb-5"
              style={{ background: "#a6b87d", color: "#1c1810" }}
            >
              {featured.category.toUpperCase()}
            </div>
            <h2
              className="display"
              style={{
                fontSize: "clamp(28px, 3.5vw, 44px)",
                fontWeight: 500,
                lineHeight: 1.1,
                marginBottom: 20,
                maxWidth: 680,
              }}
            >
              {featured.title}
            </h2>
            <p style={{ fontSize: 16, color: "#c8d2a8", lineHeight: 1.7, maxWidth: 560, marginBottom: 24 }}>
              {featured.excerpt}
            </p>
            <div style={{ fontSize: 13, color: "#a6b87d" }}>
              {featured.date} · {featured.readTime} read
            </div>
          </Link>
        </div>
      </section>

      {/* Grid */}
      <section style={{ padding: "0 0 96px" }}>
        <div className="container-x">
          <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/journal/${post.slug}`}
                className="card block group"
                style={{ padding: 0, overflow: "hidden", transition: "transform 200ms" }}
              >
                {/* Art stand-in */}
                <div
                  style={{
                    height: 200,
                    background: "linear-gradient(135deg, #e8e1d4 0%, #d4cbbb 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="28" stroke="#c4ad82" strokeWidth="2" fill="none" />
                    <path d="M32 12 Q40 24 32 36 Q24 24 32 12Z" fill="#8a7a58" opacity="0.5" />
                    <line x1="32" y1="36" x2="32" y2="52" stroke="#8a7a58" strokeWidth="2" />
                    <line x1="24" y1="44" x2="40" y2="44" stroke="#c4ad82" strokeWidth="1.5" />
                  </svg>
                </div>
                <div style={{ padding: "24px 28px 28px" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-pill"
                      style={{
                        background: categoryColors[post.category] ?? "#8a7a58",
                        color: "#f5f0e6",
                      }}
                    >
                      {post.category.toUpperCase()}
                    </span>
                    <span style={{ fontSize: 12, color: "#8a7a58" }}>{post.date}</span>
                  </div>
                  <h3
                    className="font-display font-semibold mb-3"
                    style={{ fontSize: 20, lineHeight: 1.3, color: "#1c1810" }}
                  >
                    {post.title}
                  </h3>
                  <p style={{ fontSize: 14, color: "#5a4f3a", lineHeight: 1.65, marginBottom: 16 }}>
                    {post.excerpt}
                  </p>
                  <div style={{ fontSize: 12, color: "#8a7a58" }}>{post.readTime} read</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
