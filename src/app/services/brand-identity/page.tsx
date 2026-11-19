import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Identity & Strategy | Elixir Webs",
  description:
    "Build a visual identity that commands market authority, earns immediate trust, and makes you the obvious choice in your market.",
};

export default function BrandIdentityPage() {
  return <ServicePageLayout data={SERVICES_DATA["brand-identity"]} />;
}
