// Typed fetch wrapper for the backend API.

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const BASE = `${API_URL}/api/v1`;

export type Category = { id: string; slug: string; name: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  art: string;
  price: number; // paisa
  compareAt: number | null;
  stock: number;
  short: string;
  description: string;
  details: string[];
  badge: string | null;
  category: Category;
};

export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "CANCELED"
  | "SHIPPED"
  | "DELIVERED";

export type PaymentMethod = "COD" | "SSLCOMMERZ";

export type OrderItem = {
  id: string;
  productId: string;
  qty: number;
  unitPrice: number;
  nameSnap: string;
  artSnap: string;
  product?: Product;
};

export type Order = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shipping: number;
  codFee: number;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  area: string;
  city: string;
  postcode: string | null;
  notes: string | null;
  items: OrderItem[];
  createdAt: string;
};

export type CreateOrderInput = {
  items: { productId: string; qty: number }[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  area: string;
  city: string;
  postcode?: string;
  notes?: string;
  paymentMethod: PaymentMethod;
};

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    let message = `${res.status} ${res.statusText}`;
    try {
      const body = await res.json();
      if (body?.message) {
        message = Array.isArray(body.message) ? body.message.join(", ") : body.message;
      }
    } catch {
      /* swallow */
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

// ---------- Products ----------
export async function listProducts(params?: {
  category?: string;
  q?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "name";
  page?: number;
  pageSize?: number;
}): Promise<{ items: Product[]; pagination: { page: number; pageSize: number; total: number; totalPages: number } }> {
  const search = new URLSearchParams();
  if (params?.category && params.category !== "All") search.set("category", params.category.toLowerCase());
  if (params?.q) search.set("q", params.q);
  if (params?.sort) search.set("sort", params.sort);
  if (params?.page) search.set("page", String(params.page));
  if (params?.pageSize) search.set("pageSize", String(params.pageSize));
  const query = search.toString();
  return http(`/products${query ? `?${query}` : ""}`);
}

export function getProductBySlug(slug: string): Promise<Product> {
  return http(`/products/${encodeURIComponent(slug)}`);
}

// ---------- Orders ----------
export function createOrder(input: CreateOrderInput): Promise<Order> {
  return http(`/orders`, { method: "POST", body: JSON.stringify(input) });
}

export function getOrder(id: string): Promise<Order> {
  return http(`/orders/${encodeURIComponent(id)}`);
}

// ---------- Payments ----------
export function initiatePayment(orderId: string): Promise<{
  gatewayUrl: string;
  orderId: string;
  orderNumber: string;
  returnTarget: string;
}> {
  return http(`/payments/initiate`, { method: "POST", body: JSON.stringify({ orderId }) });
}
