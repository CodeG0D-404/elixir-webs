import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/contact/MouseGlow";
import StarBackground from "@/components/contact/StarBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Elixir Webs | Premium Web Engineering & Digital Studio",
    template: "%s | Elixir Webs",
  },
  description:
    "Websites, dashboards, SaaS platforms, AI automation, and custom software engineered for ambitious businesses.",
  keywords: [
    "web development",
    "SaaS development",
    "AI automation",
    "Next.js",
    "TypeScript",
    "digital studio",
    "UI/UX design",
  ],
  openGraph: {
    siteName: "Elixir Webs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans min-h-full bg-[#05070B] text-white antialiased flex flex-col`}
      >
        {/* ── Global background effects (fixed, z-0) ── */}
        {/* These cover every page automatically — no per-page duplication needed */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <StarBackground />
        </div>

        {/* Mouse-tracked radial glow */}
        <MouseGlow />

        {/* ── Layout chrome ── */}
        <Navbar />

        <main className="relative z-10 flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
