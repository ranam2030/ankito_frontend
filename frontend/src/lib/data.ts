import { listProducts as apiList, getProductBySlug as apiGet, type Product } from "./api";
import { FALLBACK_PRODUCTS } from "./products";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function safeListProducts(params?: Parameters<typeof apiList>[0]): Promise<Product[]> {
  if (!API_URL) {
    let items = [...FALLBACK_PRODUCTS];
    if (params?.category && params.category !== "All") {
      const slug = params.category.toLowerCase();
      items = items.filter((p) => p.category.slug === slug);
    }
    if (params?.sort === "price-asc") items.sort((a, b) => a.price - b.price);
    if (params?.sort === "price-desc") items.sort((a, b) => b.price - a.price);
    if (params?.sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));
    return items;
  }
  try {
    const { items } = await apiList(params);
    return items;
  } catch {
    return FALLBACK_PRODUCTS;
  }
}

export async function safeGetProduct(slug: string): Promise<Product | null> {
  if (!API_URL) {
    return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
  try {
    return await apiGet(slug);
  } catch {
    return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
}
