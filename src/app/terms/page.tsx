import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import PageTransition from "@/components/ui/PageTransition";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Elixir Webs Studio services.",
};

export default function TermsPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// LEGAL AGREEMENT"
          title="Terms & Conditions"
          subtitle="Last updated: August 2026. Terms governing the use of Elixir Webs services and website."
        />

        <section className="mx-auto max-w-4xl px-6 pb-24">
          <GlassCard className="p-8 md:p-12 space-y-8 text-zinc-300 text-sm leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-white mb-3">1. Services & Engagement</h2>
              <p className="text-zinc-400">
                Elixir Webs provides custom digital engineering, website development, SaaS software architecture, UI/UX design, and AI automation services under agreed Statement of Work (SOW) contracts and proposals.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">2. Code & Intellectual Property Ownership</h2>
              <p className="text-zinc-400">
                Upon full payment of project invoices, Elixir Webs transfers 100% ownership of custom-developed codebase repositories, designs, and digital assets to the client. Elixir Webs retains ownership only of general pre-existing open-source libraries or utility components used.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">3. Payment Terms & Invoicing</h2>
              <p className="text-zinc-400">
                Unless otherwise specified in an SOW, projects are billed according to agreed milestone schedules (e.g., 50% deposit / 50% upon completion). Payments are due within 14 calendar days of invoice date.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">4. Limitation of Liability</h2>
              <p className="text-zinc-400">
                Elixir Webs shall not be liable for indirect, incidental, or consequential damages resulting from the use or inability to use deployed software systems beyond the total fee paid for the specific engagement.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">5. Governing Law</h2>
              <p className="text-zinc-400">
                These terms are governed by the laws of India, without regard to its conflict of law principles. Any legal disputes shall be handled in designated competent courts.
              </p>
            </div>
          </GlassCard>
        </section>
      </PageTransition>
    </PageWrapper>
  );
}
