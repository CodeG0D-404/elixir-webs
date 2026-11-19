import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "UI/UX Design",
  description:
    "Research-driven product design, component libraries, and interactive prototypes crafted in Figma for conversion.",
};

export default function UIUXDesignPage() {
  return <ServicePageLayout data={SERVICES_DATA["ui-ux-design"]} />;
}
