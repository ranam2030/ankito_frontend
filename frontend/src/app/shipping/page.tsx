import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shipping & Delivery — Ankito",
  description: "Shipping rates, estimated delivery times, and everything else you need to know about getting your order.",
};

const sections = [
  {
    title: "Delivery areas",
    body: `We currently ship within Bangladesh only. All orders are dispatched from our workshop in Dhaka.

Dhaka Metro deliveries are handled by our own cycle-rickshaw couriers for orders under 3 kg — typically arriving the next working day after dispatch. For outside Dhaka we use SA Paribahan, Sundarban Courier, and Pathao Courier depending on your district.`,
  },
  {
    title: "Shipping rates",
    body: `Free shipping on all orders over ৳ 2,000.

For orders under ৳ 2,000:
• Dhaka Metro — ৳ 60
• Outside Dhaka — ৳ 120

These rates apply per order, not per item. We'll always try to dispatch in a single shipment.`,
  },
  {
    title: "Processing time",
    body: `Most orders are packed and dispatched within 1–2 working days of payment confirmation. Working days are Sunday–Thursday, 10 am–6 pm.

During sale events or peak seasons (Eid, Puja, New Year) this may extend to 3–4 working days. If there's going to be a delay, we'll email you.`,
  },
  {
    title: "Estimated delivery times",
    body: `After dispatch:
• Dhaka Metro — 1 working day
• Chittagong, Sylhet, Rajshahi — 2–3 working days
• All other districts — 3–5 working days

These are estimates. Remote upazilas and courier disruptions during hartals or adverse weather may add extra time.`,
  },
  {
    title: "Tracking your order",
    body: `Once your order ships, you'll receive an SMS and email with a tracking number and a link to the courier's tracking page. You can also view order status from your Ankito account page, or from the order confirmation link in your email if you checked out as a guest.`,
  },
  {
    title: "Cash on delivery (COD)",
    body: `COD is available for most areas. A ৳ 30 COD handling fee applies, shown clearly at checkout.

Please have the exact amount ready for the courier. Our couriers are not able to provide change for large denominations. If you miss a delivery attempt, the courier will try once more before returning the parcel.`,
  },
  {
    title: "Damaged or missing items",
    body: `If your order arrives damaged, or items are missing, please contact us within 48 hours of delivery with your order number and a photo. We'll arrange a replacement or refund immediately. Email: hello@ankito.com.bd`,
  },
];

export default function ShippingPage() {
  return (
    <main>
      <section style={{ padding: "72px 0 96px" }}>
        <div className="container-x" style={{ maxWidth: 720 }}>
          <div className="eyebrow mb-3">Delivery</div>
          <h1
            className="display"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 500, lineHeight: 1.04, marginBottom: 12 }}
          >
            Shipping & delivery.
          </h1>
          <p style={{ fontSize: 15, color: "#5a4f3a", marginBottom: 56, lineHeight: 1.7 }}>
            Everything you need to know about getting your order from our workshop to your door.
          </p>

          <div className="grid gap-10">
            {sections.map(({ title, body }) => (
              <div key={title} style={{ borderTop: "1px solid rgba(28,24,16,0.10)", paddingTop: 32 }}>
                <h2 className="font-display font-semibold mb-4" style={{ fontSize: 22, color: "#1c1810" }}>
                  {title}
                </h2>
                <div style={{ fontSize: 15, color: "#5a4f3a", lineHeight: 1.8, whiteSpace: "pre-line" }}>
                  {body}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 56,
              padding: "32px 36px",
              background: "#f0ebe0",
              borderRadius: 16,
              border: "1px solid rgba(28,24,16,0.08)",
            }}
          >
            <p style={{ fontSize: 15, color: "#5a4f3a", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#1c1810" }}>Questions?</strong> Email us at{" "}
              <a href="mailto:hello@ankito.com.bd" className="text-bamboo-600 underline">
                hello@ankito.com.bd
              </a>{" "}
              or use our{" "}
              <Link href="/contact" className="text-bamboo-600 underline">
                contact form
              </Link>
              . We respond within one working day.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
