import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-Commerce Solutions | Elixir Webs",
  description:
    "Remove every barrier between your customer and their purchase. We build e-commerce stores that load fast, convert more, and bring customers back.",
};

export default function EcommercePage() {
  return <ServicePageLayout data={SERVICES_DATA["ecommerce"]} />;
}
