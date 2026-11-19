"use client";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import PageWrapper from "@/components/ui/PageWrapper";
import PageTransition from "@/components/ui/PageTransition";

export default function ContactSection() {
  return (
    <PageWrapper>
      <PageTransition>
        <section className="relative min-h-[85vh] text-white">
          <div className="relative z-10 mx-auto flex min-h-[85vh] w-full max-w-7xl items-center px-6 py-24 lg:px-12">
            <div className="grid w-full grid-cols-1 gap-20 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Left */}
              <ContactInfo />

              {/* Right */}
              <ContactForm />
            </div>
          </div>
        </section>
      </PageTransition>
    </PageWrapper>
  );
}