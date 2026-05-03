import { createClient } from "@sanity/client";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

// Example GROQ query for direct frontend usage. The default flow goes through
// our NestJS backend (which is the source of truth, with stock + orders),
// but you can use this for content-only pages like the journal.
export const PRODUCTS_QUERY = /* groq */ `
  *[_type == "product" && isActive == true] | order(_createdAt desc) {
    _id, slug, name, art, price, compareAt, stock, short, description, details, badge,
    "category": category->{ slug, name }
  }
`;
