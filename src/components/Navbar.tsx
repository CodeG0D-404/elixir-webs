"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Service links for dropdown ──────────────────────────────────────────────
const SERVICES = [
  {
    label: "Website Development",
    href: "/services/website-development",
    desc: "Your #1 sales tool, reimagined",
  },
  {
    label: "Web Applications",
    href: "/services/web-applications",
    desc: "Custom business platforms that scale",
  },
  {
    label: "SaaS Development",
    href: "/services/saas-development",
    desc: "Revenue-ready SaaS products",
  },
  {
    label: "AI & Automation",
    href: "/services/ai-automation",
    desc: "Automate what slows you down",
  },
  {
    label: "UI/UX Design",
    href: "/services/ui-ux-design",
    desc: "Design that earns trust & drives sales",
  },
  {
    label: "SEO & Organic Growth",
    href: "/services/seo-growth",
    desc: "Rank for buyer-intent searches",
  },
  {
    label: "Brand Identity",
    href: "/services/brand-identity",
    desc: "Command authority, build trust",
  },
  {
    label: "E-Commerce Solutions",
    href: "/services/ecommerce",
    desc: "Turn your store into a revenue engine",
  },
  {
    label: "Maintenance & Support",
    href: "/services/maintenance-support",
    desc: "Your growth partner, ongoing",
  },
];

const NAV_LINKS = [
  { label: "// WORK", href: "/portfolio" },
  { label: "// ABOUT", href: "/about" },
  { label: "// PROCESS", href: "/process" },
  { label: "// INDUSTRIES", href: "/industries" },
  { label: "// BLOG", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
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

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/5 bg-[#05070B]/90 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-elixir">
        <div className="flex items-center justify-between py-5">
          {/* ── Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <Image
              src="/logo/logo.png"
              alt="Elixir Webs"
              width={36}
              height={36}
              priority
              className="h-9 w-9 object-contain"
            />
            <span className="hidden font-mono text-sm tracking-[0.25em] text-white uppercase sm:block">
              ELIXIR.WEBS
            </span>
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden items-center gap-8 lg:flex">
            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className={`flex items-center gap-1 font-mono text-xs tracking-[0.2em] transition-colors ${
                  isActive("/services")
                    ? "text-white"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                // SERVICES
                <ChevronDown
                  size={11}
                  className={`transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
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
                    className="absolute left-0 top-full mt-4 w-72 rounded-2xl border border-white/5 bg-[#05070B]/98 p-2 shadow-[0_24px_64px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
                    onMouseEnter={handleServicesEnter}
                    onMouseLeave={handleServicesLeave}
                  >
                    {SERVICES.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        role="menuitem"
                        className="flex flex-col gap-0.5 rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.04]"
                      >
                        <span className="text-sm font-medium text-white">
                          {service.label}
                        </span>
                        <span className="text-xs text-zinc-600">
                          {service.desc}
                        </span>
                      </Link>
                    ))}

                    <div className="mt-1 border-t border-white/5 pt-1">
                      <Link
                        href="/services"
                        className="flex items-center gap-2 rounded-xl px-4 py-3 text-xs text-zinc-500 transition-colors hover:bg-white/[0.04] hover:text-white"
                      >
                        View all services →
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
                className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                  isActive(link.href)
                    ? "text-white"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className={`rounded-lg border px-5 py-2.5 font-mono text-xs tracking-[0.15em] transition-all duration-300 ${
                isActive("/contact")
                  ? "border-[#9B111E] text-white"
                  : "border-white/10 text-zinc-300 hover:border-[#9B111E] hover:text-white"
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
            className="flex h-10 w-10 items-center justify-center text-zinc-400 transition-colors hover:text-white lg:hidden"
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
              className="overflow-hidden border-t border-white/5"
            >
              <div className="space-y-1 py-6">
                {/* Mobile services toggle */}
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex w-full items-center justify-between px-2 py-3 font-mono text-sm tracking-[0.15em] text-zinc-400 hover:text-white transition-colors"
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
                      className="overflow-hidden pl-4"
                    >
                      {SERVICES.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="block px-2 py-2.5 text-sm text-zinc-500 transition-colors hover:text-white"
                        >
                          {service.label}
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        className="block px-2 py-2.5 text-xs text-zinc-600 transition-colors hover:text-zinc-400"
                      >
                        All services →
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>

                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-2 py-3 font-mono text-sm tracking-[0.15em] transition-colors ${
                      isActive(link.href)
                        ? "text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="block w-full rounded-lg border border-white/10 px-5 py-3 text-center font-mono text-sm tracking-[0.15em] text-zinc-300 transition-all duration-300 hover:border-[#9B111E] hover:text-white"
                  >
                    LET&apos;S TALK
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
