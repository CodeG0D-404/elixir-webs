"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-zinc-950/60 p-10 text-center backdrop-blur-xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#9B111E]/20 text-[#9B111E]">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="mt-6 text-2xl font-bold text-white">Message Received</h3>
        <p className="mt-3 max-w-sm text-sm text-zinc-400 leading-relaxed">
          Thank you for reaching out to Elixir Webs. Our team will review your project requirements and respond within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 rounded-lg border border-white/15 px-6 py-2.5 font-mono text-xs tracking-wider text-zinc-300 transition-colors hover:border-[#9B111E] hover:text-white"
        >
          SEND ANOTHER INQUIRY
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-10" autoComplete="off">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      {/* Row 1 */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 font-mono"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="e.g. John Doe"
            className="w-full border-b border-zinc-800 bg-transparent pb-3 text-base sm:text-lg text-white placeholder:text-zinc-600 focus:border-[#9B111E] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 font-mono"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 88207 90801"
            className="w-full border-b border-zinc-800 bg-transparent pb-3 text-base sm:text-lg text-white placeholder:text-zinc-600 focus:border-[#9B111E] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 font-mono"
          >
            Business Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="w-full border-b border-zinc-800 bg-transparent pb-3 text-base sm:text-lg text-white placeholder:text-zinc-600 focus:border-[#9B111E] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 font-mono"
          >
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Optional"
            className="w-full border-b border-zinc-800 bg-transparent pb-3 text-base sm:text-lg text-white placeholder:text-zinc-600 focus:border-[#9B111E] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Service Selection */}
      <div>
        <label
          htmlFor="service"
          className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 font-mono"
        >
          Primary Service of Interest
        </label>
        <select
          id="service"
          name="service"
          defaultValue=""
          className="w-full border-b border-zinc-800 bg-transparent pb-3 text-base sm:text-lg text-white focus:border-[#9B111E] focus:outline-none transition-colors cursor-pointer"
        >
          <option value="" disabled className="bg-[#05070B] text-zinc-500">
            Select a service area
          </option>
          <option value="website-development" className="bg-[#05070B] text-white">
            Website Design & Development
          </option>
          <option value="web-applications" className="bg-[#05070B] text-white">
            Custom Web Applications
          </option>
          <option value="saas-development" className="bg-[#05070B] text-white">
            SaaS Development
          </option>
          <option value="mobile-apps" className="bg-[#05070B] text-white">
            Mobile App Development
          </option>
          <option value="ai-automation" className="bg-[#05070B] text-white">
            AI & Workflow Automation
          </option>
          <option value="ui-ux" className="bg-[#05070B] text-white">
            UI / UX Design
          </option>
          <option value="seo-growth" className="bg-[#05070B] text-white">
            SEO & Search Visibility
          </option>
          <option value="brand-identity" className="bg-[#05070B] text-white">
            Branding & Creative Design
          </option>
          <option value="ecommerce" className="bg-[#05070B] text-white">
            E-Commerce Solutions
          </option>
          <option value="digitalization" className="bg-[#05070B] text-white">
            Business Digitalization & Growth
          </option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 font-mono"
        >
          Project Scope & Objectives *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Briefly describe your business, what you're looking to build or improve, your timeline, and any specific goals."
          className="w-full resize-none border-b border-zinc-800 bg-transparent pb-3 text-base sm:text-lg text-white placeholder:text-zinc-600 focus:border-[#9B111E] focus:outline-none transition-colors"
        />
      </div>

      {/* Submit Button */}
      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#9B111E] px-8 py-4 font-mono text-sm uppercase tracking-wider text-white transition-all hover:bg-[#b81423] hover:shadow-[0_0_30px_rgba(155,17,30,0.45)] active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <span>{loading ? "TRANSMITTING..." : "SUBMIT INQUIRY"}</span>
          <ArrowRight size={16} />
        </button>

        <p className="text-xs text-zinc-500 font-mono">
          We protect your privacy. No spam or third-party sharing.
        </p>
      </div>
    </form>
  );
}
