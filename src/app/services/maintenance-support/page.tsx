import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maintenance & Support",
  description:
    "Proactive monitoring, security updates, performance tuning, and retainer development to keep your digital systems operating at peak.",
};

export default function MaintenanceSupportPage() {
  return <ServicePageLayout data={SERVICES_DATA["maintenance-support"]} />;
}
