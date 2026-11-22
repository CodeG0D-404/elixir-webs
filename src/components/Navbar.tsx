"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PHONE_NUMBERS, CONTACT_EMAIL } from "@/data/contact";

// ─── Service links for dropdown ──────────────────────────────────────────────
const SERVICES = [
  {
    label: "Website Development",
    href: "/services/website-development",
    desc: "High-performance digital storefronts that convert",
  },
  {
    label: "Web Applications",
    href: "/services/web-applications",
    desc: "Custom platforms built around your business workflow",
  },
  {
    label: "SaaS Development",
    href: "/services/saas-development",
    desc: "Subscription-ready software products engineered to scale",
  },
  {
    label: "AI & Automation",
    href: "/services/ai-automation",
    desc: "Practical business automation that eliminates manual friction",
  },
  {
    label: "UI/UX Design",
    href: "/services/ui-ux-design",
    desc: "User experiences that command trust and drive conversions",
  },
  {
    label: "SEO & Organic Growth",
    href: "/services/seo-growth",
    desc: "Strategic search visibility for buyer-intent traffic",
  },
  {
    label: "Brand Identity",
    href: "/services/brand-identity",
    desc: "Distinctive positioning and premium visual systems",
  },
  {
    label: "E-Commerce Solutions",
    href: "/services/ecommerce",
    desc: "Fast, frictionless stores designed for repeat revenue",
  },
  {
    label: "Maintenance & Support",
    href: "/services/maintenance-support",
    desc: "Continuous infrastructure reliability and improvements",
  },
];

const NAV_LINKS = [
  { label: "// WORK", href: "/portfolio" },
  { label: "// ABOUT", href: "/about" },
  { label: "// FOUNDERS", href: "/meet-the-founders" },
  { label: "// PROCESS", href: "/process" },
  { label: "// INDUSTRIES", href: "/industries" },
  { label: "// BLOG", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [phoneMenuOpen, setPhoneMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phoneTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setPhoneMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const handleServicesEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120);
  };

  const handlePhoneEnter = () => {
    if (phoneTimer.current) clearTimeout(phoneTimer.current);
    setPhoneMenuOpen(true);
  };

  const handlePhoneLeave = () => {
    phoneTimer.current = setTimeout(() => setPhoneMenuOpen(false), 150);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
          ? "border-b border-white/5 bg-[#05070B]/90 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
        }`}
    >
      <div className="container-elixir">
        <div className="flex items-center justify-between py-4 sm:py-5">
          {/* ── Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-85"
          >
            <Image
              src="/logo/logo.png"
              alt="Elixir Webs"
              width={34}
              height={34}
              priority
              className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
            />
            <span className="font-mono text-sm tracking-[0.25em] text-white uppercase font-bold">
              ELIXIR.WEBS
            </span>
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden items-center gap-7 xl:gap-8 lg:flex">
            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className={`flex items-center gap-1 font-mono text-xs tracking-[0.2em] transition-colors py-2 ${isActive("/services")
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                  }`}
              >
                // SERVICES
                <ChevronDown
                  size={11}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full mt-3 w-80 rounded-2xl border border-white/10 bg-[#05070B]/98 p-2.5 shadow-[0_24px_64px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
                    onMouseEnter={handleServicesEnter}
                    onMouseLeave={handleServicesLeave}
                  >
                    {SERVICES.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        role="menuitem"
                        className="flex flex-col gap-0.5 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/[0.05]"
                      >
                        <span className="text-sm font-medium text-white">
                          {service.label}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {service.desc}
                        </span>
                      </Link>
                    ))}

                    <div className="mt-1 border-t border-white/5 pt-1.5">
                      <Link
                        href="/services"
                        className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
                      >
                        <span>Explore all digital capabilities</span>
                        <span className="text-[#9B111E]">&rarr;</span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other links */}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-mono text-xs tracking-[0.2em] transition-colors py-2 ${isActive(link.href)
                    ? "text-white font-medium"
                    : "text-zinc-400 hover:text-white"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── Desktop Right Actions: Call Lines & Talk CTA ── */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Phone dropdown trigger */}
            <div
              className="relative"
              onMouseEnter={handlePhoneEnter}
              onMouseLeave={handlePhoneLeave}
            >
              <button
                aria-label="Direct Call Lines"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-mono text-zinc-300 transition-all hover:border-[#9B111E]/60 hover:text-white"
              >
                <Phone size={13} className="text-[#9B111E]" />
                <span className="hidden xl:inline">CALL US</span>
                <ChevronDown size={11} className={phoneMenuOpen ? "rotate-180" : ""} />
              </button>

              <AnimatePresence>
                {phoneMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-white/10 bg-[#05070B]/98 p-3 shadow-2xl backdrop-blur-2xl"
                  >
                    <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase px-2 py-1">
                      // DIRECT PHONE LINES
                    </div>
                    <div className="mt-1 space-y-1">
                      {PHONE_NUMBERS.map((p) => (
                        <a
                          key={p.number}
                          href={p.tel}
                          className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-mono text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-[#9B111E]"
                        >
                          <span>{p.formatted}</span>
                          <span className="text-[10px] text-zinc-500">{p.label}</span>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Let's Talk CTA */}
            <Link
              href="/contact"
              className={`rounded-lg border px-5 py-2 font-mono text-xs tracking-[0.15em] transition-all duration-300 ${isActive("/contact")
                  ? "border-[#9B111E] bg-[#9B111E]/10 text-white shadow-[0_0_20px_rgba(155,17,30,0.25)]"
                  : "border-white/15 text-zinc-200 hover:border-[#9B111E] hover:text-white hover:bg-white/[0.02]"
                }`}
            >
              LET&apos;S TALK
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:text-white lg:hidden"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-white/10 pb-6"
            >
              <div className="space-y-1 py-4">
                {/* Mobile services toggle */}
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex w-full items-center justify-between px-2 py-3 font-mono text-sm tracking-[0.15em] text-zinc-300 hover:text-white transition-colors"
                >
                  // SERVICES
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-4 space-y-1"
                    >
                      {SERVICES.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="block px-2 py-2 text-sm text-zinc-400 transition-colors hover:text-white"
                        >
                          {service.label}
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        className="block px-2 py-2 text-xs font-mono text-[#9B111E] transition-colors"
                      >
                        All services &rarr;
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>

                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-2 py-3 font-mono text-sm tracking-[0.15em] transition-colors ${isActive(link.href)
                        ? "text-white font-semibold"
                        : "text-zinc-400 hover:text-white"
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Direct Phone Numbers on Mobile */}
                <div className="mt-4 pt-4 border-t border-white/10 px-2">
                  <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2.5 flex items-center gap-2">
                    <Phone size={13} className="text-[#9B111E]" />
                    <span>DIRECT PHONE LINES (TAP TO CALL)</span>
                  </div>
                  <div className="grid gap-2">
                    {PHONE_NUMBERS.map((phone) => (
                      <a
                        key={phone.number}
                        href={phone.tel}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-xs text-zinc-200 active:bg-[#9B111E]/20"
                      >
                        <span>{phone.formatted}</span>
                        <span className="text-[10px] text-[#9B111E] font-semibold">CALL &rarr;</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Mobile Email & CTA */}
                <div className="pt-4 px-2 space-y-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white"
                  >
                    <Mail size={13} className="text-[#9B111E]" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>

                  <Link
                    href="/contact"
                    className="block w-full rounded-xl bg-[#9B111E] px-5 py-3 text-center font-mono text-sm tracking-[0.15em] font-semibold text-white transition-all hover:bg-[#b81423]"
                  >
                    LET&apos;S TALK &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
