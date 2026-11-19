import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SaaS Development",
  description:
    "End-to-end SaaS product engineering from MVP architecture to multi-tenant production system with automated Stripe billing.",
};

export default function SaaSDevelopmentPage() {
  return <ServicePageLayout data={SERVICES_DATA["saas-development"]} />;
}
