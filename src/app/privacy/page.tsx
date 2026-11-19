import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import PageTransition from "@/components/ui/PageTransition";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Elixir Webs Studio.",
};

export default function PrivacyPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// LEGAL DOCUMENT"
          title="Privacy Policy"
          subtitle="Last updated: August 2026. How Elixir Webs collects, uses, and protects your information."
        />

        <section className="mx-auto max-w-4xl px-6 pb-24">
          <GlassCard className="p-8 md:p-12 space-y-8 text-zinc-300 text-sm leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
              <p className="text-zinc-400">
                When you interact with Elixir Webs (via contact forms, consultation bookings, or email communications), we collect personal information including your full name, business email address, phone number, company name, and project scope details.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">2. How We Use Information</h2>
              <p className="text-zinc-400">
                We use the information collected solely to respond to project inquiries, prepare technical proposals, communicate regarding active software engineering projects, and satisfy legal compliance obligations. We never sell, rent, or trade your personal data.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">3. Cookies & Analytics</h2>
              <p className="text-zinc-400">
                We use privacy-focused analytics tools (such as Vercel Analytics) to track aggregated, non-personally-identifiable site metrics to optimize website performance. No cross-site tracking cookies are deployed.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">4. Intellectual Property & Client Confidentiality</h2>
              <p className="text-zinc-400">
                All client project specifications, proprietary codebase data, business logic disclosures, and NDA agreements are strictly protected under mutual confidentiality covenants.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">5. Contact Us</h2>
              <p className="text-zinc-400">
                For questions regarding this Privacy Policy or your data privacy rights, email our legal team at{" "}
                <a href="mailto:privacy@elixirwebs.com" className="text-white underline">
                  privacy@elixirwebs.com
                </a>.
              </p>
            </div>
          </GlassCard>
        </section>
      </PageTransition>
    </PageWrapper>
  );
}
