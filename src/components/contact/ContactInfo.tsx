"use client";

import { HiOutlineEnvelope, HiOutlinePhone } from "react-icons/hi2";
import { IoLocationOutline } from "react-icons/io5";

export default function ContactInfo() {
  return (
    <div className="flex flex-col justify-center">
      {/* Heading */}
      <h1 className="max-w-xl text-6xl font-light leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-8xl">
        Let's build
        <br />
        something
        <br />
        extraordinary.
      </h1>

      {/* Description */}
      <p className="mt-10 max-w-lg text-lg leading-8 text-zinc-400">
        Whether you need a high-converting website, a scalable SaaS platform,
        or AI-powered automation, we'd love to hear about your project and help
        bring it to life.
      </p>

      {/* Contact Details */}
      <div className="mt-14 space-y-6">
        <a
          href="mailto:hello@elixirwebs.com"
          className="group flex items-center gap-4 text-lg text-zinc-300 transition-colors hover:text-cyan-400"
        >
          <HiOutlineEnvelope className="text-xl" />
          <span>hello@elixirwebs.com</span>
        </a>

        <a
          href="tel:+919876543210"
          className="group flex items-center gap-4 text-lg text-zinc-300 transition-colors hover:text-cyan-400"
        >
          <HiOutlinePhone className="text-xl" />
          <span>+91 98765 43210</span>
        </a>

        <div className="flex items-center gap-4 text-lg text-zinc-300">
          <IoLocationOutline className="text-xl" />
          <span>India · Working Worldwide</span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-12 h-px w-full max-w-md bg-gradient-to-r from-cyan-500/40 via-zinc-700 to-transparent" />

      {/* Status */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />

          <span className="text-base font-medium text-zinc-200">
            Currently accepting new projects
          </span>
        </div>

        <p className="max-w-md text-sm leading-7 text-zinc-500">
          Average response time is under 24 hours. We typically begin with a
          quick discovery conversation to understand your goals before proposing
          the best solution.
        </p>
      </div>
    </div>
  );
}