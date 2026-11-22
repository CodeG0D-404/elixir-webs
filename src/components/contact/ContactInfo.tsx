"use client";

import { HiOutlineEnvelope, HiOutlinePhone } from "react-icons/hi2";
import { IoLocationOutline } from "react-icons/io5";
import { PHONE_NUMBERS, CONTACT_EMAIL, LOCATION_STRING } from "@/data/contact";

export default function ContactInfo() {
  return (
    <div className="flex flex-col justify-center">
      {/* Heading */}
      <h1 className="max-w-xl text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
        Let's build
        <br />
        something
        <br />
        <span className="text-[#9B111E]">extraordinary.</span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
        Whether you need a high-converting website, custom web application,
        scalable SaaS platform, or business automation, we are ready to discuss
        your goals and build a solution that delivers real outcomes.
      </p>

      {/* Direct Contact Details */}
      <div className="mt-10 space-y-6">
        {/* Email */}
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">
            // EMAIL INQUIRIES
          </span>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group inline-flex items-center gap-3 text-base sm:text-lg text-zinc-200 transition-colors hover:text-[#9B111E]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E] transition-colors group-hover:border-[#9B111E]">
              <HiOutlineEnvelope className="text-lg" />
            </div>
            <span>{CONTACT_EMAIL}</span>
          </a>
        </div>

        {/* Direct Phone Numbers */}
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-3">
            // DIRECT CALL LINES (CALL / WHATSAPP)
          </span>
          <div className="grid gap-2.5 sm:grid-cols-1">
            {PHONE_NUMBERS.map((phone) => (
              <a
                key={phone.number}
                href={phone.tel}
                className="group flex items-center justify-between max-w-md rounded-xl border border-white/5 bg-white/[0.02] p-3 text-zinc-300 transition-all hover:border-[#9B111E]/50 hover:bg-[#9B111E]/5 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#9B111E] transition-colors group-hover:border-[#9B111E]">
                    <HiOutlinePhone className="text-base" />
                  </div>
                  <div>
                    <span className="font-mono text-sm sm:text-base font-medium text-white group-hover:text-white">
                      {phone.formatted}
                    </span>
                    <span className="block text-[11px] font-mono text-zinc-500">
                      {phone.label} · Click to call
                    </span>
                  </div>
                </div>
                <span className="font-mono text-xs text-zinc-500 group-hover:text-[#9B111E] transition-colors">
                  CALL &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Location */}
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">
            // STUDIO BASE
          </span>
          <div className="flex items-center gap-3 text-base text-zinc-300">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400">
              <IoLocationOutline className="text-lg" />
            </div>
            <span>{LOCATION_STRING}</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="my-10 h-px w-full max-w-md bg-gradient-to-r from-[#9B111E]/40 via-zinc-800 to-transparent" />

      {/* Status */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-zinc-200">
            Currently accepting new projects & consultations
          </span>
        </div>

        <p className="max-w-md text-xs sm:text-sm leading-relaxed text-zinc-500">
          Average initial consultation turnaround is under 24 hours. We begin with a
          focused technical discovery session to evaluate your project scope and objectives.
        </p>
      </div>
    </div>
  );
}
