"use client";

export default function ContactForm() {
  return (
    <form className="w-full space-y-12" autoComplete="off">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      {/* Row 1 */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500"
          >
            Full Name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            className="w-full border-b border-zinc-800 bg-transparent pb-4 text-lg text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500"
          >
            Phone
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            className="w-full border-b border-zinc-800 bg-transparent pb-4 text-lg text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500"
          >
            Email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            className="w-full border-b border-zinc-800 bg-transparent pb-4 text-lg text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500"
          >
            Company
          </label>

          <input
            id="company"
            name="company"
            type="text"
            placeholder="Optional"
            className="w-full border-b border-zinc-800 bg-transparent pb-4 text-lg text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Service */}
      <div>
        <label
          htmlFor="service"
          className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500"
        >
          Service Required
        </label>

        <select
          id="service"
          name="service"
          defaultValue=""
          className="w-full border-b border-zinc-800 bg-transparent pb-4 text-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
        >
          <option value="" disabled className="bg-[#05070B]">
            Select a service
          </option>

          <option className="bg-[#05070B]">Website Development</option>
          <option className="bg-[#05070B]">SaaS Development</option>
          <option className="bg-[#05070B]">AI Automation</option>
          <option className="bg-[#05070B]">UI / UX Design</option>
          <option className="bg-[#05070B]">Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500"
        >
          Project Details
        </label>

        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Tell us about your project, goals, timeline, or anything that would help us understand your vision."
          className="w-full resize-none border-b border-zinc-800 bg-transparent pb-4 text-lg text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none transition-colors"
        />
      </div>

      {/* Submit */}
      <div className="pt-6">
        <button
          type="submit"
          className="rounded-full bg-white px-8 py-4 text-base font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-zinc-100 active:scale-95"
        >
          Send Message
        </button>

        <p className="mt-6 text-sm text-zinc-500">
          By sending this message, you agree to our Privacy Policy.
        </p>
      </div>
    </form>
  );
}