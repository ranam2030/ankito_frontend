import type { Metadata } from "next";
import FaqClient from "./faq-client";

export const metadata: Metadata = {
  title: "FAQ — Ankito",
  description: "Answers to common questions about orders, shipping, products, returns, and repairs.",
};

export default function FaqPage() {
  return <FaqClient />;
}
