import type { Metadata } from "next";
import { CartDrawer, Toast } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ankito · অঙ্কিত — Handcrafted Bamboo, Made Slowly",
  description:
    "Ankito makes handcrafted, eco-friendly bamboo products in collaboration with weavers and woodworkers across Bangladesh. Each piece is finished by hand, never the same twice.",
  keywords: ["bamboo", "handcrafted", "Bangladesh", "eco-friendly", "Ankito", "অঙ্কিত"],
  openGraph: {
    title: "Ankito · অঙ্কিত",
    description: "Handcrafted bamboo, made slowly. Bangladesh.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <CartDrawer />
        <Toast />
      </body>
    </html>
  );
}
