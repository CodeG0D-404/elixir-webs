import type { Metadata } from "next";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Elixir Webs. Speak directly with our founders and engineering team to discuss your website, web application, SaaS, or business automation project.",
  openGraph: {
    title: "Contact Us | Elixir Webs",
    description:
      "Connect with Elixir Webs for high-performance websites, web applications, SaaS platforms, and digital solutions.",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
