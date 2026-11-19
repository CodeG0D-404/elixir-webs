import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES_DATA } from "@/data/services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation",
  description:
    "Intelligent AI workflows, LLM integrations, document processing pipelines, and context-aware bots that create real leverage.",
};

export default function AIAutomationPage() {
  return <ServicePageLayout data={SERVICES_DATA["ai-automation"]} />;
}
