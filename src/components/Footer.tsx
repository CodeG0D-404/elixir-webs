"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Home,
  Layers3,
  Mail,
  Phone,
  FolderKanban,
  Globe,
} from "lucide-react";
import { SiGithub, SiInstagram, SiX } from "react-icons/si";
import { PHONE_NUMBERS, CONTACT_EMAIL, LOCATION_STRING } from "@/data/contact";

export default function Footer() {
  const pathname = usePathname();
  const [showMobileNav, setShowMobileNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileNav(window.scrollY > 120);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/portfolio", icon: FolderKanban, label: "Work" },
    { href: "/services", icon: Layers3, label: "Services" },
    { href: "/contact", icon: Mail, label: "Contact" },
  ];

  return (
    <>
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#040404] text-white">
        {/* Background Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#9B111E]/5 blur-[160px]"
        />

        {/* Grid pattern */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-10"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">
          {/* Main Footer Links */}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3">
                <Image
                  src="/logo/logo.png"
                  width={36}
                  height={36}
                  alt="Elixir Webs"
                  className="h-9 w-9 object-contain"
                />
                <span className="font-mono text-sm tracking-[0.25em] text-white uppercase font-bold">
                  ELIXIR.WEBS
                </span>
              </Link>

              <p className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-400">
                Premium digital studio engineering high-performance websites,
                web applications, SaaS platforms, and digital solutions for growing businesses.
              </p>

              <div className="mt-8 flex items-center gap-3">
                {[
                  { icon: SiGithub, href: "https://github.com", label: "GitHub" },
                  { icon: SiX, href: "https://x.com", label: "X" },
                  { icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
                ].map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-4 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
                // Services
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li>
                  <Link href="/services/website-development" className="transition-colors hover:text-white">
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/web-applications" className="transition-colors hover:text-white">
                    Web Applications
                  </Link>
                </li>
                <li>
                  <Link href="/services/saas-development" className="transition-colors hover:text-white">
                    SaaS Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/ai-automation" className="transition-colors hover:text-white">
                    AI & Automation
                  </Link>
                </li>
                <li>
                  <Link href="/services/ui-ux-design" className="transition-colors hover:text-white">
                    UI / UX Design
                  </Link>
                </li>
                <li>
                  <Link href="/services/seo-growth" className="transition-colors hover:text-white">
                    SEO & Organic Growth
                  </Link>
                </li>
                <li>
                  <Link href="/services/brand-identity" className="transition-colors hover:text-white">
                    Brand Identity
                  </Link>
                </li>
                <li>
                  <Link href="/services/ecommerce" className="transition-colors hover:text-white">
                    E-Commerce Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/services/maintenance-support" className="transition-colors hover:text-white">
                    Maintenance & Support
                  </Link>
                </li>
              </ul>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="mb-4 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
                // Studio
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li>
                  <Link href="/about" className="transition-colors hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/meet-the-founders" className="inline-flex items-center gap-1.5 text-zinc-200 transition-colors hover:text-[#9B111E]">
                    <span>Meet the Founders</span>
                    <span className="font-mono text-[10px] text-[#9B111E] font-semibold">&rarr;</span>
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="transition-colors hover:text-white">
                    Selected Work
                  </Link>
                </li>
                <li>
                  <Link href="/case-studies" className="transition-colors hover:text-white">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="transition-colors hover:text-white">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link href="/technologies" className="transition-colors hover:text-white">
                    Technologies
                  </Link>
                </li>
                <li>
                  <Link href="/industries" className="transition-colors hover:text-white">
                    Industries
                  </Link>
                </li>
                <li>
                  <Link href="/maritime-simulation" className="transition-colors hover:text-white">
                    Maritime Simulation
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="transition-colors hover:text-white">
                    Insights & Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="transition-colors hover:text-white">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct Contact & Phone Numbers */}
            <div>
              <h4 className="mb-4 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
                // Direct Contact
              </h4>
              <div className="space-y-3.5 text-sm text-zinc-400">
                <div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-[#9B111E]"
                  >
                    <Mail size={14} className="text-[#9B111E]" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest block mb-2.5">
                    // DIRECT CALL LINES
                  </span>
                  <div className="space-y-2 font-mono text-xs">
                    {PHONE_NUMBERS.map((phone) => (
                      <a
                        key={phone.number}
                        href={phone.tel}
                        className="group flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-zinc-300 transition-all hover:border-[#9B111E]/40 hover:bg-[#9B111E]/5 hover:text-white"
                      >
                        <div className="flex items-center gap-2">
                          <Phone size={12} className="text-[#9B111E] group-hover:scale-110 transition-transform" />
                          <span>{phone.formatted}</span>
                        </div>
                        <span className="text-[10px] text-zinc-500 group-hover:text-[#9B111E]">
                          CALL
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 text-xs text-zinc-500">
                  <Globe size={13} />
                  <span>{LOCATION_STRING}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-zinc-500 md:flex-row">
            <span>
              &copy; {new Date().getFullYear()} Elixir Webs Studio. All rights reserved.
            </span>

            <div className="flex gap-6">
              <Link href="/privacy" className="transition-colors hover:text-zinc-300">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-zinc-300">
                Terms of Service
              </Link>
              <Link href="/faq" className="transition-colors hover:text-zinc-300">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Mobile Navigation */}
      <nav
        className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-2xl border border-white/10 bg-[#05070B]/90 p-1.5 backdrop-blur-xl transition-all duration-500 ${
          showMobileNav
            ? "translate-y-0 opacity-100"
            : "translate-y-24 opacity-0"
        } lg:hidden`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center rounded-xl px-4 py-2 text-[10px] font-mono tracking-wider transition ${
                active
                  ? "bg-[#9B111E] text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Icon size={16} />
              <span className="mt-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
