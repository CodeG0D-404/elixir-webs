import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Development",
  description:
    "Custom high-performance websites built with Next.js, TypeScript, and Tailwind CSS. Built to rank, load fast, and convert visitors.",
};

export default function WebsiteDevelopmentPage() {
  return <ServicePageLayout data={SERVICES_DATA["website-development"]} />;
}
