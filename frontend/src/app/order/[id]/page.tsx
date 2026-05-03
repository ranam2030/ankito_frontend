import Link from "next/link";
import { notFound } from "next/navigation";
import { renderArt } from "@/components/BambooArt";
import { Icon } from "@/components/Icons";
import { getOrder, type Order } from "@/lib/api";
import { formatBDT } from "@/lib/format";

export const dynamic = "force-dynamic";

interface SearchParams {
  status?: string;
}

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: SearchParams;
}) {
  if (!process.env.NEXT_PUBLIC_API_URL) {
    return (
      <main className="container-x" style={{ paddingTop: 80, paddingBottom: 96, textAlign: "center" }}>
        <h1 className="display text-[40px]" style={{ fontWeight: 500 }}>Order received.</h1>
        <p className="text-ink-700 mt-3">
          The frontend is running without a connected backend. In production, this page reads the order from the API.
        </p>
        <Link href="/shop" className="btn btn-primary mt-8">Continue shopping</Link>
      </main>
    );
  }

  let order: Order;
  try {
    order = await getOrder(params.id);
  } catch {
    notFound();
  }

  const variant = pickVariant(order, searchParams.status);

  return (
    <main className="animate-fade-in">
      <section style={{ padding: "64px 0 32px" }}>
        <div className="container-x">
          <div className="text-center" style={{ maxWidth: 640, margin: "0 auto" }}>
            <div
              className="w-20 h-20 rounded-pill grid place-items-center mx-auto mb-7"
              style={{ background: variant.iconBg, color: variant.iconFg }}
            >
              <variant.Icon />
            </div>
            <div className="eyebrow mb-2" style={{ color: variant.eyebrowColor }}>
              {variant.eyebrow}
            </div>
            <h1 className="display mb-4" style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 500 }}>
              {variant.title}
            </h1>
            <p className="text-[17px] text-ink-700 leading-relaxed">{variant.body}</p>
            <div className="mono-num text-[13px] text-ink-500 mt-6 inline-block px-4 py-2 rounded-pill" style={{ background: "#ede4cf" }}>
              Order # {order.orderNumber}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "32px 0 80px" }}>
        <div className="container-x" style={{ maxWidth: 760 }}>
          <div className="card p-7 mb-4">
            <div className="font-display text-[22px] font-medium mb-5">Items</div>
            {order.items.map((it) => (
              <div
                key={it.id}
                className="grid gap-4 py-4"
                style={{ gridTemplateColumns: "72px 1fr auto", alignItems: "center", borderBottom: "1px solid rgba(28, 24, 16, 0.06)" }}
              >
                <div className="bg-cream-100 rounded-lg p-2" style={{ width: 72, height: 72 }}>
                  {renderArt(it.artSnap)}
                </div>
                <div>
                  <div className="font-display text-[16px] font-medium leading-tight">{it.nameSnap}</div>
                  <div className="text-[12px] text-ink-500 mt-0.5">
                    Qty {it.qty} · {formatBDT(it.unitPrice)} each
                  </div>
                </div>
                <div className="mono-num font-semibold">{formatBDT(it.unitPrice * it.qty)}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div className="card p-7">
              <div className="eyebrow mb-2">Shipping to</div>
              <div className="font-display text-[18px] font-medium">{order.customerName}</div>
              <div className="text-[14px] text-ink-700 mt-2 leading-relaxed">
                {order.address}<br />
                {order.area}, {order.city}{order.postcode ? ` · ${order.postcode}` : ""}<br />
                {order.customerPhone}
              </div>
            </div>
            <div className="card p-7">
              <div className="eyebrow mb-3">Summary</div>
              <Row label="Subtotal" value={formatBDT(order.subtotal)} />
              <Row label="Shipping" value={order.shipping === 0 ? "Free" : formatBDT(order.shipping)} />
              {order.codFee > 0 && <Row label="COD fee" value={formatBDT(order.codFee)} />}
              <div className="flex justify-between font-display text-[20px] font-semibold mt-3 pt-3" style={{ borderTop: "1px solid rgba(28, 24, 16, 0.10)" }}>
                <span>Total</span>
                <span className="mono-num">{formatBDT(order.total)}</span>
              </div>
              <div className="text-[12px] text-ink-500 mt-3">
                Paid via <span className="font-semibold">{order.paymentMethod === "COD" ? "Cash on delivery" : "SSLCommerz"}</span> · Status: <span className="font-semibold">{order.status}</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link href="/shop" className="btn btn-primary">
              Continue shopping <Icon.ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-[14px] py-1">
      <span className="text-ink-700">{label}</span>
      <span className="mono-num font-semibold">{value}</span>
    </div>
  );
}

function pickVariant(order: Order, statusHint?: string) {
  // Hard-fail states first
  if (order.status === "FAILED" || statusHint === "failed") {
    return {
      eyebrow: "Payment failed",
      eyebrowColor: "#a55428",
      title: "Your payment didn't go through.",
      body: "No charge was made. You can try again from your cart, or pick a different payment method.",
      Icon: Icon.Close,
      iconBg: "#f0c8a8",
      iconFg: "#7d3e1c",
    };
  }
  if (order.status === "CANCELED" || statusHint === "canceled") {
    return {
      eyebrow: "Order canceled",
      eyebrowColor: "#6b5d44",
      title: "Order canceled.",
      body: "You canceled the payment. Your cart is empty — start fresh whenever you like.",
      Icon: Icon.Close,
      iconBg: "#ede4cf",
      iconFg: "#3a3225",
    };
  }
  // PAID — online payment confirmed
  if (order.status === "PAID") {
    return {
      eyebrow: "Order confirmed",
      eyebrowColor: "#404d24",
      title: "Thank you. We'll begin packing.",
      body: "We've received your payment. A confirmation email is on its way, with tracking details to follow once your order ships.",
      Icon: Icon.Check,
      iconBg: "#d8dcc4",
      iconFg: "#2c361a",
    };
  }
  // PENDING (COD) or anything else still in progress
  return {
    eyebrow: "Order received",
    eyebrowColor: "#404d24",
    title: order.paymentMethod === "COD" ? "Thank you. We'll be in touch." : "Awaiting payment confirmation.",
    body:
      order.paymentMethod === "COD"
        ? "Your order has been received. Pay the courier in cash on delivery — we'll send tracking details once your order ships."
        : "We're confirming your payment with the gateway. This page will update once we have a result.",
    Icon: Icon.Check,
    iconBg: "#d8dcc4",
    iconFg: "#2c361a",
  };
}
