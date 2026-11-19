import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO & Organic Growth | Elixir Webs",
  description:
    "Rank for buyer-intent searches, compound inbound leads, and make Google your most consistent source of new business.",
};

export default function SeoGrowthPage() {
  return <ServicePageLayout data={SERVICES_DATA["seo-growth"]} />;
}
