import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Applications",
  description:
    "Complex full-stack web applications, dashboards, and internal tools engineered for scalability and real-time performance.",
};

export default function WebApplicationsPage() {
  return <ServicePageLayout data={SERVICES_DATA["web-applications"]} />;
}
