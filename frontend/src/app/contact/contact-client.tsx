"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    // Simulate — replace with actual API call
    await new Promise((r) => setTimeout(r, 800));
    setSending(false);
    setSent(true);
  };

  return (
    <main>
      <section style={{ padding: "72px 0 96px" }}>
        <div className="container-x" style={{ maxWidth: 640 }}>
          <div className="eyebrow mb-3">Get in touch</div>
          <h1
            className="display"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 500, lineHeight: 1.04, marginBottom: 12 }}
          >
            We&apos;d love to hear from you.
          </h1>
          <p style={{ fontSize: 15, color: "#5a4f3a", marginBottom: 48, lineHeight: 1.7 }}>
            Questions about an order, a product, or just want to say hello? We respond within one working day
            (Sunday–Thursday).
          </p>

          {sent ? (
            <div
              style={{
                padding: "40px 36px",
                background: "#d8dcc4",
                borderRadius: 16,
                textAlign: "center",
              }}
            >
              <div
                className="w-12 h-12 rounded-full grid place-items-center mx-auto mb-4"
                style={{ background: "#2c361a", color: "#f5f0e6" }}
              >
                <Icon.Check />
              </div>
              <h2 className="font-display text-[22px] font-semibold mb-2" style={{ color: "#1c1810" }}>
                Message sent
              </h2>
              <p style={{ fontSize: 15, color: "#404d24" }}>
                We&apos;ll get back to you at <strong>{form.email}</strong> within one working day.
              </p>
            </div>
          ) : (
            <div className="grid gap-5">
              <div className="grid gap-5" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div>
                  <label className="text-[13px] font-semibold text-ink-700 block mb-2">Name</label>
                  <input
                    className="input w-full"
                    placeholder="Your name"
                    value={form.name}
                    onChange={set("name")}
                  />
                </div>
                <div>
                  <label className="text-[13px] font-semibold text-ink-700 block mb-2">Email</label>
                  <input
                    className="input w-full"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={set("email")}
                  />
                </div>
              </div>
              <div>
                <label className="text-[13px] font-semibold text-ink-700 block mb-2">Subject</label>
                <select className="input w-full" value={form.subject} onChange={set("subject")}>
                  <option value="">Select a topic</option>
                  <option value="order">My order</option>
                  <option value="product">Product question</option>
                  <option value="return">Return or repair</option>
                  <option value="wholesale">Wholesale enquiry</option>
                  <option value="press">Press / media</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div>
                <label className="text-[13px] font-semibold text-ink-700 block mb-2">Message</label>
                <textarea
                  className="input w-full"
                  rows={6}
                  placeholder="Tell us what's on your mind…"
                  value={form.message}
                  onChange={set("message")}
                  style={{ resize: "vertical" }}
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={sending || !form.name || !form.email || !form.message}
                className="btn btn-primary btn-lg"
                style={{ alignSelf: "flex-start" }}
              >
                {sending ? "Sending…" : "Send message"}
              </button>
            </div>
          )}

          {/* Other contact info */}
          <div
            style={{
              marginTop: 56,
              borderTop: "1px solid rgba(28,24,16,0.10)",
              paddingTop: 40,
              display: "grid",
              gap: 24,
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            }}
          >
            {[
              { label: "Email", value: "hello@ankito.com.bd" },
              { label: "Phone / WhatsApp", value: "+880 1700-000000" },
              { label: "Working hours", value: "Sun–Thu, 10 am – 6 pm BST" },
              { label: "Workshop address", value: "Mirpur DOHS, Dhaka 1216, Bangladesh" },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#8a7a58", marginBottom: 6, textTransform: "uppercase" }}>
                  {label}
                </div>
                <div style={{ fontSize: 14, color: "#1c1810", lineHeight: 1.5 }}>{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
