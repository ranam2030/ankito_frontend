import type { Metadata } from "next";
import ContactClient from "./contact-client";

export const metadata: Metadata = {
  title: "Contact — Ankito",
  description: "Get in touch with Ankito. Questions about orders, products, wholesale, or just a hello.",
};

export default function ContactPage() {
  return <ContactClient />;
}
