"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { Icon } from "@/components/Icons";

const faqs = [
  {
    category: "Orders & payment",
    items: [
      {
        q: "What payment methods do you accept?",
        a: "We accept Cash on Delivery (COD) with a ৳ 30 handling fee, and online card payments via SSLCommerz (Visa, Mastercard, bKash, Nagad, and major Bangladeshi bank cards). You can choose your preferred method at checkout.",
      },
      {
        q: "Can I change or cancel my order after placing it?",
        a: "You can cancel or change an order within 2 hours of placing it by emailing hello@ankito.com.bd with your order number. After that, if we've already packed and dispatched it, we'd ask you to use our returns process instead.",
      },
      {
        q: "Do you offer bulk or wholesale pricing?",
        a: "Yes — for orders of 10 or more units of any product, email us for a quote. We offer 15–30% off retail depending on volume. We can also do custom branding for corporate gifting.",
      },
      {
        q: "I didn't receive an order confirmation email. What should I do?",
        a: "Check your spam folder first. If it's not there, email us at hello@ankito.com.bd with your name, phone number, and the approximate order time and we'll look it up for you.",
      },
    ],
  },
  {
    category: "Shipping & delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "Dhaka Metro orders typically arrive the next working day after dispatch. Outside Dhaka it's 2–5 working days depending on your district. We dispatch most orders within 1–2 working days.",
      },
      {
        q: "Is free shipping available?",
        a: "Yes — free shipping on all orders over ৳ 2,000. Below that it's ৳ 60 for Dhaka Metro and ৳ 120 for the rest of Bangladesh.",
      },
      {
        q: "Do you ship outside Bangladesh?",
        a: "Not yet. We're working on it. If you're based outside Bangladesh and really want a piece, email us — we may be able to arrange something informally for large orders.",
      },
    ],
  },
  {
    category: "Products & materials",
    items: [
      {
        q: "Is the bamboo treated with any chemicals?",
        a: "No synthetic chemicals are used on any Ankito product. We use food-safe linseed or mustard oil as a finish. Some structural pieces are kiln-dried at the workshop to reduce moisture content before finishing.",
      },
      {
        q: "Will my bamboo piece crack?",
        a: "Small hairline cracks along the grain are a natural response to changes in humidity — especially in air-conditioned rooms. They don't affect structural integrity and are not a defect. To minimise cracking, keep your piece away from direct AC airflow and apply a little oil every few months.",
      },
      {
        q: "Are the products food-safe?",
        a: "Our cups, plates, cutting boards, and coasters are all finished with food-grade oil and are safe for direct food contact. We recommend hand-washing only — no dishwashers.",
      },
      {
        q: "Where is the bamboo sourced from?",
        a: "We use Muli (Melocanna baccifera) and Borak (Bambusa balcooa) bamboo sourced from the Chittagong Hill Tracts and parts of Sylhet. Both are native species harvested under agreements that protect the root systems.",
      },
    ],
  },
  {
    category: "Returns & repairs",
    items: [
      {
        q: "What is your return policy?",
        a: "14-day returns on unused items in original packaging, no questions asked. Email us with your order number to start a return. Refunds are processed within 3 working days of receiving the item.",
      },
      {
        q: "What is the lifetime repair service?",
        a: "Any structural issue — loose bindings, cracked joints, bent frames — is covered for life. Send the piece back to us (we'll cover postage for orders originally over ৳ 2,000) and we'll repair it for free.",
      },
      {
        q: "My item arrived damaged. What do I do?",
        a: "Email hello@ankito.com.bd within 48 hours of delivery with a photo and your order number. We'll send a replacement or refund straight away.",
      },
    ],
  },
];

export default function FaqClient() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (key: string) => setOpen((o) => (o === key ? null : key));

  return (
    <main>
      <section style={{ padding: "72px 0 96px" }}>
        <div className="container-x" style={{ maxWidth: 720 }}>
          <div className="eyebrow mb-3">Help</div>
          <h1
            className="display"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 500, lineHeight: 1.04, marginBottom: 12 }}
          >
            Frequently asked questions.
          </h1>
          <p style={{ fontSize: 15, color: "#5a4f3a", marginBottom: 56, lineHeight: 1.7 }}>
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href="/contact" className="text-bamboo-600 underline">
              Get in touch
            </a>
            .
          </p>

          <div className="grid gap-12">
            {faqs.map(({ category, items }) => (
              <div key={category}>
                <div className="eyebrow mb-5">{category}</div>
                <div>
                  {items.map(({ q, a }) => {
                    const key = `${category}:${q}`;
                    const isOpen = open === key;
                    return (
                      <div key={q} style={{ borderTop: "1px solid rgba(28,24,16,0.10)" }}>
                        <button
                          onClick={() => toggle(key)}
                          className="w-full flex justify-between items-start gap-4 py-5 text-left"
                        >
                          <span className="font-display font-semibold text-[17px]" style={{ color: "#1c1810", lineHeight: 1.35 }}>
                            {q}
                          </span>
                          <span
                            className="mt-0.5 text-ink-500 flex-shrink-0"
                            style={{ transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 200ms" }}
                          >
                            <Icon.Plus />
                          </span>
                        </button>
                        {isOpen && (
                          <div className="pb-5 animate-fade-in" style={{ fontSize: 15, color: "#5a4f3a", lineHeight: 1.75 }}>
                            {a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <div style={{ borderTop: "1px solid rgba(28,24,16,0.10)" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
