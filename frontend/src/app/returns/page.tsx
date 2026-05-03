import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Returns & Repairs — Ankito",
  description: "Our 14-day return policy and lifetime repair service. We stand behind every piece we make.",
};

export default function ReturnsPage() {
  return (
    <main>
      <section style={{ padding: "72px 0 96px" }}>
        <div className="container-x" style={{ maxWidth: 720 }}>
          <div className="eyebrow mb-3">Policy</div>
          <h1
            className="display"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 500, lineHeight: 1.04, marginBottom: 12 }}
          >
            Returns & repairs.
          </h1>
          <p style={{ fontSize: 15, color: "#5a4f3a", marginBottom: 56, lineHeight: 1.7 }}>
            We make things to last. When they don&apos;t, we fix them.
          </p>

          {[
            {
              title: "14-day returns",
              body: `You can return any Ankito product within 14 days of delivery for a full refund, no questions asked — as long as it's in its original condition and packaging.

To start a return:
1. Email hello@ankito.com.bd with your order number and the item(s) you'd like to return.
2. We'll send you a return address and (for orders over ৳ 2,000) a prepaid courier slip.
3. Once we receive the item and confirm its condition, we'll process your refund within 3 working days.

Refunds go to the original payment method. For COD orders, we'll ask for a bKash or bank account number.`,
            },
            {
              title: "Non-returnable items",
              body: `We're unable to accept returns on:
• Items that show signs of use, wear, or modification
• Items not in their original packaging
• Items purchased during clearance sales (marked "Final sale")
• Custom or personalised orders

If you're unsure whether your item qualifies, just email us first.`,
            },
            {
              title: "Damaged on arrival",
              body: `If something arrives damaged or isn't what you ordered, we'll replace it or refund it in full — including return shipping. Please email us within 48 hours of delivery with a photo and your order number. We'll sort it the same day.`,
            },
            {
              title: "Lifetime repair service",
              body: `This is the part we're most proud of.

Every Ankito piece comes with a lifetime repair guarantee for structural issues: loose bindings, cracked joints, bent frames. If something goes structurally wrong — through normal use, or just over time — bring or send it back to us and we'll repair it for free.

We can't repair cosmetic wear (surface scratches, natural colour changes, patina) — that's the piece ageing, and it's meant to happen.

To use the repair service, email hello@ankito.com.bd with your order number (if you have it) and a photo of the issue.`,
            },
            {
              title: "Repurposing",
              body: `If we genuinely can't repair a piece, we'll ask your permission to break it down and use the bamboo in other products — offcut pieces, experimental designs, or workshop materials. Nothing goes to waste. We'll send you a 20% discount code as a thank-you.`,
            },
          ].map(({ title, body }) => (
            <div key={title} style={{ borderTop: "1px solid rgba(28,24,16,0.10)", paddingTop: 32, marginBottom: 10 }}>
              <h2 className="font-display font-semibold mb-4" style={{ fontSize: 22, color: "#1c1810" }}>
                {title}
              </h2>
              <div style={{ fontSize: 15, color: "#5a4f3a", lineHeight: 1.8, whiteSpace: "pre-line" }}>{body}</div>
            </div>
          ))}

          <div
            style={{
              marginTop: 48,
              padding: "32px 36px",
              background: "#f0ebe0",
              borderRadius: 16,
              border: "1px solid rgba(28,24,16,0.08)",
            }}
          >
            <p style={{ fontSize: 15, color: "#5a4f3a", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#1c1810" }}>Need help?</strong> Email us at{" "}
              <a href="mailto:hello@ankito.com.bd" className="text-bamboo-600 underline">
                hello@ankito.com.bd
              </a>{" "}
              or use our{" "}
              <Link href="/contact" className="text-bamboo-600 underline">
                contact form
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
