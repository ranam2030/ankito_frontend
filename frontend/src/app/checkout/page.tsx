"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { renderArt } from "@/components/BambooArt";
import { Icon } from "@/components/Icons";
import { createOrder, initiatePayment, type PaymentMethod } from "@/lib/api";
import { formatBDT } from "@/lib/format";
import { cartTotals, useCart } from "@/store/cart";

type Step = 1 | 2 | 3;

interface FormState {
  name: string;
  email: string;
  phone: string;
  address: string;
  area: string;
  city: string;
  postcode: string;
  notes: string;
  paymentMethod: PaymentMethod;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  area: "",
  city: "",
  postcode: "",
  notes: "",
  paymentMethod: "COD",
};

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (mounted && items.length === 0) router.replace("/cart");
  }, [mounted, items.length, router]);

  if (!mounted) return <div className="container-x" style={{ minHeight: "60vh" }} />;
  if (items.length === 0) return null;

  const { subtotal, shipping, total: cartTotalNoCod, count } = cartTotals(items);
  const codFee = form.paymentMethod === "COD" ? 3000 : 0;
  const total = cartTotalNoCod + codFee;

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const goStep = (n: Step) => {
    setError(null);
    if (n === 2) {
      if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
        setError("Please fill in your name, email, and phone.");
        return;
      }
    }
    if (n === 3) {
      if (!form.address.trim() || !form.area.trim() || !form.city.trim()) {
        setError("Please fill in your full shipping address.");
        return;
      }
    }
    setStep(n);
  };

  const onSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const order = await createOrder({
        items: items.map((i) => ({ productId: i.product.id, qty: i.qty })),
        customerName: form.name,
        customerEmail: form.email,
        customerPhone: form.phone,
        address: form.address,
        area: form.area,
        city: form.city,
        postcode: form.postcode || undefined,
        notes: form.notes || undefined,
        paymentMethod: form.paymentMethod,
      });

      if (form.paymentMethod === "SSLCOMMERZ") {
        const session = await initiatePayment(order.id);
        clear();
        // Redirect to gateway
        window.location.href = session.gatewayUrl;
        return;
      }

      // COD — clear cart and go to confirmation
      clear();
      router.push(`/order/${order.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong placing your order.");
      setSubmitting(false);
    }
  };

  return (
    <main className="container-x animate-fade-in" style={{ paddingTop: 40, paddingBottom: 96 }}>
      <Link href="/cart" className="btn-ghost text-[13px] inline-flex items-center gap-2 mb-3 text-ink-500 hover:text-ink-900">
        <Icon.ArrowLeft /> Back to cart
      </Link>
      <h1 className="display text-[48px]" style={{ fontWeight: 500 }}>Checkout</h1>

      {/* Step indicator */}
      <div className="flex gap-2 mt-6 mb-10">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-1 rounded-pill flex-1 transition-colors"
            style={{ background: step >= (n as Step) ? "#556434" : "#ede4cf" }}
          />
        ))}
      </div>

      <div className="grid gap-12" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
        <div>
          {/* STEP 1 — Contact */}
          <Section
            number={1}
            title="Contact"
            done={step > 1}
            active={step === 1}
            onEdit={() => setStep(1)}
            summary={step > 1 ? `${form.name} · ${form.email}` : null}
          >
            <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <Field label="Full name" value={form.name} onChange={set("name")} placeholder="Anika Rahman" />
              <Field label="Phone" value={form.phone} onChange={set("phone")} placeholder="+8801…" />
              <Field label="Email" value={form.email} onChange={set("email")} placeholder="anika@example.com" type="email" wide />
            </div>
            <button onClick={() => goStep(2)} className="btn btn-primary btn-lg mt-5">
              Continue to shipping <Icon.ArrowRight />
            </button>
          </Section>

          {/* STEP 2 — Shipping */}
          <Section
            number={2}
            title="Shipping"
            done={step > 2}
            active={step === 2}
            onEdit={() => setStep(2)}
            summary={step > 2 ? `${form.address}, ${form.area}, ${form.city}` : null}
          >
            <div className="grid gap-4">
              <Field label="Street address" value={form.address} onChange={set("address")} placeholder="House 12, Road 5" />
              <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
                <Field label="Area" value={form.area} onChange={set("area")} placeholder="Gulshan" />
                <Field label="City" value={form.city} onChange={set("city")} placeholder="Dhaka" />
                <Field label="Postcode" value={form.postcode} onChange={set("postcode")} placeholder="1212" />
              </div>
              <div className="field">
                <label className="field-label">Delivery notes (optional)</label>
                <textarea className="textarea" value={form.notes} onChange={set("notes")} placeholder="Apartment number, gate code, anything that helps the courier find you." />
              </div>
            </div>
            <button onClick={() => goStep(3)} className="btn btn-primary btn-lg mt-5">
              Continue to review <Icon.ArrowRight />
            </button>
          </Section>

          {/* STEP 3 — Review & Pay */}
          <Section number={3} title="Review & pay" active={step === 3}>
            <div className="bg-cream-100 rounded-xl p-5 mb-5">
              <div className="eyebrow mb-2">Payment method</div>
              <div className="grid gap-2">
                <PaymentOption
                  label="Cash on delivery"
                  description="Pay in cash when your order is handed over by the courier. Available across Bangladesh."
                  meta="৳ 30 fee"
                  active={form.paymentMethod === "COD"}
                  onClick={() => setForm((f) => ({ ...f, paymentMethod: "COD" }))}
                />
                <PaymentOption
                  label="Pay online (SSLCommerz)"
                  description="Cards, mobile banking (bKash, Nagad, Rocket), and net banking. Instant confirmation."
                  meta="No extra fee"
                  active={form.paymentMethod === "SSLCOMMERZ"}
                  onClick={() => setForm((f) => ({ ...f, paymentMethod: "SSLCOMMERZ" }))}
                />
              </div>
            </div>

            {error && (
              <div
                className="rounded-xl p-4 mb-4 text-[13.5px]"
                style={{ background: "rgba(196, 109, 61, 0.10)", color: "#7d3e1c", border: "1px solid #d99464" }}
              >
                {error}
              </div>
            )}

            <button
              onClick={onSubmit}
              disabled={submitting}
              className="btn btn-accent btn-lg btn-block"
            >
              {submitting
                ? "Placing your order…"
                : form.paymentMethod === "COD"
                  ? `Place order · ${formatBDT(total)}`
                  : `Pay online · ${formatBDT(total)}`}
              {!submitting && <Icon.ArrowRight />}
            </button>
            <div className="text-[12px] text-ink-500 leading-relaxed mt-4 text-center" style={{ maxWidth: 420, margin: "16px auto 0" }}>
              By placing this order you agree to Ankito&apos;s terms and acknowledge our privacy policy. Stock is reserved for 30 minutes.
            </div>
          </Section>
        </div>

        {/* Order summary */}
        <aside>
          <div className="card p-7 sticky" style={{ top: 96 }}>
            <div className="font-display text-[20px] font-medium mb-5">Your order · {count} {count === 1 ? "piece" : "pieces"}</div>
            <div className="flex flex-col gap-4 mb-5">
              {items.map((i) => (
                <div key={i.id} className="grid gap-3" style={{ gridTemplateColumns: "56px 1fr auto", alignItems: "center" }}>
                  <div className="bg-cream-100 rounded-md p-1.5" style={{ width: 56, height: 56 }}>
                    {renderArt(i.product.art)}
                  </div>
                  <div>
                    <div className="text-[14px] font-display font-medium leading-tight">{i.product.name}</div>
                    <div className="text-[11px] text-ink-500 mt-0.5">Qty {i.qty}</div>
                  </div>
                  <div className="mono-num text-[14px] font-semibold">{formatBDT(i.product.price * i.qty)}</div>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid rgba(28, 24, 16, 0.10)", paddingTop: 12 }}>
              <Row label="Subtotal" value={formatBDT(subtotal)} />
              <Row label="Shipping" value={shipping === 0 ? "Free" : formatBDT(shipping)} />
              {codFee > 0 && <Row label="COD fee" value={formatBDT(codFee)} />}
              <div className="flex justify-between font-display text-[22px] font-semibold mt-3 pt-3" style={{ borderTop: "1px solid rgba(28, 24, 16, 0.10)" }}>
                <span>Total</span>
                <span className="mono-num">{formatBDT(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

// ---------- helpers ----------

function Section({
  number,
  title,
  active,
  done,
  summary,
  onEdit,
  children,
}: {
  number: number;
  title: string;
  active: boolean;
  done?: boolean;
  summary?: string | null;
  onEdit?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="card p-7 mb-4">
      <div className="flex justify-between items-center" style={{ marginBottom: active ? 20 : 0 }}>
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-pill grid place-items-center text-[12px] font-bold"
            style={{
              background: done ? "#556434" : active ? "#2c361a" : "#ede4cf",
              color: done || active ? "#fbf7ef" : "#6b5d44",
            }}
          >
            {done ? <Icon.Check /> : number}
          </div>
          <div className="font-display text-[22px] font-medium">{title}</div>
        </div>
        {done && summary && (
          <button onClick={onEdit} className="text-[13px] text-bamboo-700 font-semibold underline-offset-4 hover:underline">
            Edit
          </button>
        )}
      </div>
      {!active && summary && <div className="text-[14px] text-ink-700 mt-3">{summary}</div>}
      {active && children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  wide,
}: {
  label: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  type?: string;
  wide?: boolean;
}) {
  return (
    <div className="field" style={wide ? { gridColumn: "1 / -1" } : undefined}>
      <label className="field-label">{label}</label>
      <input className="input" type={type} value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
}

function PaymentOption({
  label,
  description,
  meta,
  active,
  onClick,
}: {
  label: string;
  description: string;
  meta: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-left rounded-xl p-4 transition-all"
      style={{
        background: active ? "#fbf7ef" : "transparent",
        border: active ? "2px solid #556434" : "2px solid transparent",
        boxShadow: active ? "0 1px 2px rgba(60, 40, 18, 0.08)" : "none",
      }}
    >
      <div className="flex justify-between items-start gap-3">
        <div className="flex items-start gap-3">
          <div
            className="w-5 h-5 rounded-pill border-2 mt-0.5 grid place-items-center"
            style={{ borderColor: active ? "#556434" : "#c4ad82" }}
          >
            {active && <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#556434" }} />}
          </div>
          <div>
            <div className="font-display text-[16px] font-semibold">{label}</div>
            <div className="text-[13px] text-ink-700 mt-1 leading-relaxed">{description}</div>
          </div>
        </div>
        <span className="text-[12px] font-semibold text-ink-500 whitespace-nowrap">{meta}</span>
      </div>
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-[14px] py-1.5">
      <span className="text-ink-700">{label}</span>
      <span className="mono-num font-semibold">{value}</span>
    </div>
  );
}
