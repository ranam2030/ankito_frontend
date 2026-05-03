import { notFound } from "next/navigation";
import { ProductView } from "./product-view";
import { safeGetProduct, safeListProducts } from "@/lib/data";

export const revalidate = 60;

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await safeGetProduct(params.slug);
  if (!product) notFound();

  const all = await safeListProducts();
  const related = all
    .filter((p) => p.id !== product.id && p.category.slug === product.category.slug)
    .slice(0, 3);

  return <ProductView product={product} related={related} />;
}
