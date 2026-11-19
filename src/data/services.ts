// ─── Service Data ────────────────────────────────────────────────────────────
// Central source of truth for all service content.
// Written from a customer-first perspective: business outcomes, not technology.
// Used by ServicePageLayout, Services overview, Footer, and Navbar dropdown.

import React from "react";

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceData {
  id: string;
  badge: string;
  title: React.ReactNode;
  subtitle: string;
  description: string;
  features: ServiceFeature[];
  deliverables: string[];
  technologies: string[];
  timeline: string;
  startingPrice: string;
  processSteps: ServiceProcessStep[];
}

export const SERVICES_DATA: Record<string, ServiceData> = {
  "website-development": {
    id: "website-development",
    badge: "// YOUR DIGITAL STOREFRONT",
    title: React.createElement(
      React.Fragment,
      null,
      "Your website is your ",
      React.createElement("span", { className: "text-zinc-400" }, "#1 sales tool.")
    ),
    subtitle:
      "Most business websites lose more customers than they win. Yours won't. We build fast, beautiful, conversion-focused websites that make your business look world-class and turn visitors into buyers.",
    description:
      "Your website is working 24/7 — or it isn't. A slow, generic, or outdated website actively drives customers to your competitors. We design and build premium custom websites that load instantly, rank on Google, and guide visitors toward taking action. Every decision — from layout to copy to speed — is made with one goal: growing your business.",
    features: [
      {
        title: "Conversion-First Design",
        description:
          "Every page is designed to guide visitors toward one clear action — enquiry, purchase, or booking.",
      },
      {
        title: "Loads in Under 2 Seconds",
        description:
          "Slow websites lose 53% of visitors. Yours will load instantly on any device, anywhere in the world.",
      },
      {
        title: "Ranks on Google",
        description:
          "Built with search visibility baked in from day one — structured data, fast load times, and clean architecture.",
      },
      {
        title: "Easy Content Management",
        description:
          "Update your own content without technical help. Add new pages, blog posts, and team members in minutes.",
      },
      {
        title: "Mobile-First Experience",
        description:
          "Over 60% of your visitors are on mobile. Your website will look and work flawlessly on every screen size.",
      },
      {
        title: "Visitor Insights",
        description:
          "Know exactly how many people visited, where they came from, and what they did — so you can make better decisions.",
      },
    ],
    deliverables: [
      "Custom website design (no templates)",
      "Mobile-optimised pages",
      "Search engine ready setup",
      "Easy content management system",
      "Visitor analytics dashboard",
      "30-day post-launch support",
      "Performance & speed guarantee",
    ],
    technologies: [],
    timeline: "4–8 weeks",
    startingPrice: "From $3,500",
    processSteps: [
      {
        step: 1,
        title: "Business Discovery",
        description:
          "We learn your business, your customers, and what success looks like. No assumptions.",
      },
      {
        step: 2,
        title: "Design & Strategy",
        description:
          "Custom designs made to match your brand and convert your specific audience — reviewed until perfect.",
      },
      {
        step: 3,
        title: "Build & Test",
        description:
          "We build your site and test it rigorously on every device and browser before launch.",
      },
      {
        step: 4,
        title: "Launch & Hand Over",
        description:
          "Go live with zero downtime. We train your team, set up analytics, and stay available post-launch.",
      },
    ],
  },

  "web-applications": {
    id: "web-applications",
    badge: "// CUSTOM BUSINESS PLATFORMS",
    title: React.createElement(
      React.Fragment,
      null,
      "Platforms built around ",
      React.createElement("span", { className: "text-zinc-400" }, "how you work.")
    ),
    subtitle:
      "Off-the-shelf software forces your business to adapt to it. We build custom platforms that work exactly the way you and your customers need — eliminating bottlenecks and unlocking new capabilities.",
    description:
      "Spreadsheets, disconnected tools, and manual processes are holding your growth back. We design and build custom web applications — client portals, operations dashboards, booking systems, partner platforms — that streamline how your business operates and create a premium experience for your customers.",
    features: [
      {
        title: "Built for Your Business Logic",
        description:
          "Every rule, workflow, and exception your business has is handled — not worked around.",
      },
      {
        title: "Real-Time Information",
        description:
          "Live data your team can act on instantly — inventory, bookings, pipelines, tickets, whatever matters most.",
      },
      {
        title: "Role-Based Access",
        description:
          "Admins see everything. Clients see theirs. Staff see what they need. Secure by design.",
      },
      {
        title: "Connects Your Tools",
        description:
          "Integrates with your CRM, payment processor, calendar, or any other service your business runs on.",
      },
      {
        title: "Secure Login & Access",
        description:
          "Bank-grade authentication protecting your business data and your customers' information.",
      },
      {
        title: "Works on Any Device",
        description:
          "Whether your team is at a desk or on site, your platform works seamlessly on phone, tablet, or desktop.",
      },
    ],
    deliverables: [
      "Custom platform tailored to your workflow",
      "User management & access controls",
      "Third-party service integrations",
      "Admin management dashboard",
      "Automated reporting & notifications",
      "Full documentation & team training",
      "Ongoing support plan",
    ],
    technologies: [],
    timeline: "8–16 weeks",
    startingPrice: "From $12,000",
    processSteps: [
      {
        step: 1,
        title: "Workflow Discovery",
        description:
          "We map how your business currently runs and identify what a custom platform needs to do.",
      },
      {
        step: 2,
        title: "Experience Design",
        description:
          "We design every screen and user journey before a single line of work begins.",
      },
      {
        step: 3,
        title: "Iterative Build",
        description:
          "Built in sprints with regular demos — you see progress every two weeks and stay in control.",
      },
      {
        step: 4,
        title: "Launch & Scale",
        description:
          "Deployed with monitoring, training, and a roadmap for what comes next.",
      },
    ],
  },

  "saas-development": {
    id: "saas-development",
    badge: "// SAAS PRODUCTS",
    title: React.createElement(
      React.Fragment,
      null,
      "Turn your idea into ",
      React.createElement("span", { className: "text-zinc-400" }, "recurring revenue.")
    ),
    subtitle:
      "You have an idea for a software product. We turn it into a real, revenue-generating SaaS business — handling everything from user onboarding and subscription billing to the core product itself.",
    description:
      "Building a SaaS product is complex. Most ideas fail in execution — poor onboarding, unreliable billing, slow performance, and a product that doesn't retain users. We've done this before. We build SaaS platforms with the right foundations: smooth onboarding that gets users to value fast, billing that runs itself, and a product architecture that can grow with your customer base.",
    features: [
      {
        title: "Subscription Billing That Runs Itself",
        description:
          "Automated monthly billing, trial management, upgrades, downgrades, and failed payment recovery.",
      },
      {
        title: "Onboarding That Converts",
        description:
          "Users who reach their first value moment quickly become paying customers. We design that journey.",
      },
      {
        title: "Multi-Tier Access",
        description:
          "Free, pro, and enterprise plans with the right features and restrictions for each tier.",
      },
      {
        title: "Business Intelligence Dashboard",
        description:
          "Track MRR, churn, active users, and feature adoption — the numbers that tell you if your product is healthy.",
      },
      {
        title: "White-Label Ready",
        description:
          "Offer your product under your clients' brands — opening enterprise deals and agency channels.",
      },
      {
        title: "API for Your Customers",
        description:
          "Let your customers connect your product to their own tools, increasing stickiness and LTV.",
      },
    ],
    deliverables: [
      "Full SaaS platform",
      "Automated subscription billing",
      "User onboarding flow",
      "Admin & analytics dashboard",
      "Marketing landing page",
      "Customer API & documentation",
      "Launch readiness checklist",
    ],
    technologies: [],
    timeline: "12–20 weeks",
    startingPrice: "From $25,000",
    processSteps: [
      {
        step: 1,
        title: "Product Strategy",
        description:
          "We define your ideal customer, core value proposition, and monetisation model.",
      },
      {
        step: 2,
        title: "Product Design",
        description:
          "User experience design, onboarding flow, and feature set — validated before building.",
      },
      {
        step: 3,
        title: "MVP Launch",
        description:
          "Core features, billing, and onboarding — ready to acquire and retain your first customers.",
      },
      {
        step: 4,
        title: "Grow & Iterate",
        description:
          "Based on real user data, we expand the product to drive retention and reduce churn.",
      },
    ],
  },

  "ai-automation": {
    id: "ai-automation",
    badge: "// AI & BUSINESS AUTOMATION",
    title: React.createElement(
      React.Fragment,
      null,
      "Stop paying people ",
      React.createElement("span", { className: "text-zinc-400" }, "to do robot work.")
    ),
    subtitle:
      "Every hour your team spends on repetitive tasks is an hour not spent on growth. We identify the manual work eating your time and money — then automate it so your people can focus on what only humans can do.",
    description:
      "AI and automation are not a future trend — they are a present competitive advantage. Businesses that automate lead intake, document processing, customer support, and reporting today are outpacing those that don't. We implement practical, measurable automation that delivers ROI — not proof-of-concept experiments that gather dust.",
    features: [
      {
        title: "Lead Intake & Follow-Up Automation",
        description:
          "Every enquiry captured, qualified, and followed up automatically — no leads slipping through the cracks.",
      },
      {
        title: "AI Customer Support Assistant",
        description:
          "Handles common questions 24/7, escalating only the cases that genuinely need a human.",
      },
      {
        title: "Document Processing",
        description:
          "Contracts, invoices, and forms read and processed automatically — no manual data entry.",
      },
      {
        title: "Automated Reporting",
        description:
          "Weekly and monthly business reports generated and delivered without anyone lifting a finger.",
      },
      {
        title: "Workflow Orchestration",
        description:
          "Multi-step business processes run automatically — approvals, notifications, and handoffs included.",
      },
      {
        title: "Custom AI Assistants",
        description:
          "AI trained on your business knowledge — your policies, products, pricing, and FAQs.",
      },
    ],
    deliverables: [
      "Automated business workflows",
      "AI assistant trained on your content",
      "Lead capture & follow-up system",
      "Document processing automation",
      "Monitoring & performance dashboard",
      "Team training & handover",
      "ROI measurement framework",
    ],
    technologies: [],
    timeline: "6–14 weeks",
    startingPrice: "From $8,000",
    processSteps: [
      {
        step: 1,
        title: "Process Audit",
        description:
          "We map your current manual workflows and identify the highest-ROI automation targets.",
      },
      {
        step: 2,
        title: "Automation Design",
        description:
          "We design the automation logic, edge cases, and fallback rules — no surprises in production.",
      },
      {
        step: 3,
        title: "Build & Test",
        description:
          "Built and tested rigorously against real scenarios before touching your live business.",
      },
      {
        step: 4,
        title: "Deploy & Optimise",
        description:
          "Launched with monitoring dashboards. We track ROI and keep improving over time.",
      },
    ],
  },

  "ui-ux-design": {
    id: "ui-ux-design",
    badge: "// DESIGN THAT EARNS TRUST",
    title: React.createElement(
      React.Fragment,
      null,
      "Design that makes customers ",
      React.createElement("span", { className: "text-zinc-400" }, "choose you.")
    ),
    subtitle:
      "People judge your business in 50 milliseconds. A confusing, dated, or generic design sends them straight to a competitor. We create digital experiences that build instant trust and guide visitors toward buying.",
    description:
      "Design is not decoration — it is strategy. Every button placement, colour choice, and piece of copy influences whether a visitor stays, trusts, and converts. We combine user research with premium visual craft to create interfaces that feel effortless to use and make your business look like a category leader.",
    features: [
      {
        title: "Understand Your Customers First",
        description:
          "We research how your customers think and what they need before designing a single screen.",
      },
      {
        title: "Reduce Drop-Off & Friction",
        description:
          "Intuitive navigation and clear calls to action that guide visitors toward the outcome you want.",
      },
      {
        title: "Premium Visual Identity",
        description:
          "Every pixel considered. Your digital presence will look world-class and feel uniquely yours.",
      },
      {
        title: "Test Before You Build",
        description:
          "Interactive prototypes let you experience and refine the design before any work begins.",
      },
      {
        title: "Consistent Across Everything",
        description:
          "A design system that keeps your brand consistent whether it's a landing page, app, or email.",
      },
      {
        title: "Mobile Perfection",
        description:
          "Designed for every screen size — your customers get the same premium experience on any device.",
      },
    ],
    deliverables: [
      "Customer research & insights report",
      "Site structure & user journey maps",
      "Wireframes validated with your team",
      "Pixel-perfect visual designs",
      "Interactive clickable prototype",
      "Brand design system",
      "Developer-ready design assets",
    ],
    technologies: [],
    timeline: "4–10 weeks",
    startingPrice: "From $6,000",
    processSteps: [
      {
        step: 1,
        title: "Customer Research",
        description:
          "We study your customers, competitors, and market to design with purpose, not guesswork.",
      },
      {
        step: 2,
        title: "Structure & Flow",
        description:
          "Information architecture and user journeys mapped and validated before any visuals.",
      },
      {
        step: 3,
        title: "Visual Design",
        description:
          "High-fidelity screens designed with every state, interaction, and responsive layout.",
      },
      {
        step: 4,
        title: "Prototype & Handover",
        description:
          "Interactive prototype tested, refined, and handed over with full documentation.",
      },
    ],
  },

  "maintenance-support": {
    id: "maintenance-support",
    badge: "// YOUR ONGOING GROWTH PARTNER",
    title: React.createElement(
      React.Fragment,
      null,
      "Your digital presence, ",
      React.createElement("span", { className: "text-zinc-400" }, "always at its best.")
    ),
    subtitle:
      "Launching is the beginning, not the end. Security threats evolve, performance drifts, and businesses change. Our retainer plans ensure your digital infrastructure stays fast, secure, and always working for you.",
    description:
      "An unmaintained website is a liability. Outdated systems get hacked. Slow pages lose customers. Broken features kill trust. Our ongoing support plans give you a dedicated team monitoring your systems, handling updates, and making improvements — so you never have to worry about your digital infrastructure again.",
    features: [
      {
        title: "24/7 Uptime Monitoring",
        description:
          "We know if your site goes down before you do — and we fix it before your customers notice.",
      },
      {
        title: "Security Protection",
        description:
          "Proactive security updates and vulnerability patching that keeps your business and customer data safe.",
      },
      {
        title: "Fast Bug Resolution",
        description:
          "When something breaks, we fix it fast. Priority response with a dedicated support channel.",
      },
      {
        title: "Monthly Performance Review",
        description:
          "A clear monthly report on how your site is performing — with actionable recommendations.",
      },
      {
        title: "Ongoing Improvements",
        description:
          "Reserved hours each month to continuously improve, add features, and keep your digital presence growing.",
      },
      {
        title: "4-Hour Critical Response SLA",
        description:
          "Guaranteed response time for any production-critical issue — because your business can't wait.",
      },
    ],
    deliverables: [
      "Monthly health & performance report",
      "Proactive security monitoring",
      "Priority bug fix SLA",
      "Dedicated support channel",
      "Monthly development hours",
      "Documented change log",
      "Annual strategic review",
    ],
    technologies: [],
    timeline: "Monthly retainer",
    startingPrice: "From $500/mo",
    processSteps: [
      {
        step: 1,
        title: "System Health Audit",
        description:
          "We assess your current digital infrastructure and establish performance baselines.",
      },
      {
        step: 2,
        title: "Monitoring Setup",
        description:
          "Uptime monitoring, error alerts, and security scanning configured and active.",
      },
      {
        step: 3,
        title: "Retainer Begins",
        description:
          "Your support hours are allocated, your channel is open, and your SLA is live.",
      },
      {
        step: 4,
        title: "Continuous Improvement",
        description:
          "Monthly reviews, proactive recommendations, and ongoing improvements that compound over time.",
      },
    ],
  },

  "seo-growth": {
    id: "seo-growth",
    badge: "// SEO & ORGANIC GROWTH",
    title: React.createElement(
      React.Fragment,
      null,
      "Be found by customers ",
      React.createElement("span", { className: "text-zinc-400" }, "who are ready to buy.")
    ),
    subtitle:
      "If your business isn't appearing when customers search for what you offer, you're handing revenue to competitors. We build sustainable search visibility that compounds month over month.",
    description:
      "Paid ads stop the moment you stop paying. SEO builds an asset. We craft search strategies that get your business ranking for the exact queries your ideal customers type when they're ready to buy — turning Google into your most consistent lead generation channel.",
    features: [
      {
        title: "Buyer-Intent Keyword Strategy",
        description:
          "We identify the exact searches your best customers make — and position you to win them.",
      },
      {
        title: "Technical SEO Foundation",
        description:
          "Speed, structure, and signals that tell Google your site deserves to rank above the competition.",
      },
      {
        title: "Content That Ranks & Converts",
        description:
          "Pages and articles designed to rank for valuable searches and turn that traffic into enquiries.",
      },
      {
        title: "Local Search Domination",
        description:
          "Own your local market — Google Maps, local pack listings, and area-specific search results.",
      },
      {
        title: "Authority Building",
        description:
          "Legitimate link acquisition that builds your domain's credibility and improves every page's rankings.",
      },
      {
        title: "Monthly Progress Reporting",
        description:
          "Clear monthly reports on ranking improvements, organic traffic growth, and leads generated.",
      },
    ],
    deliverables: [
      "Full SEO audit & opportunity report",
      "Keyword strategy document",
      "On-page optimisation",
      "Technical SEO fixes",
      "Content creation & publishing",
      "Local SEO setup",
      "Monthly ranking & traffic report",
    ],
    technologies: [],
    timeline: "3–6 month campaigns",
    startingPrice: "From $1,500/mo",
    processSteps: [
      {
        step: 1,
        title: "SEO Audit",
        description:
          "Full audit of your current rankings, technical health, competitors, and growth opportunities.",
      },
      {
        step: 2,
        title: "Strategy & Keyword Plan",
        description:
          "We define the keywords and content strategy that will drive the most qualified traffic.",
      },
      {
        step: 3,
        title: "Optimise & Create",
        description:
          "On-page fixes, content publishing, and authority building executed systematically.",
      },
      {
        step: 4,
        title: "Track & Compound",
        description:
          "Monthly reporting, continuous optimisation, and a strategy that compounds over time.",
      },
    ],
  },

  "brand-identity": {
    id: "brand-identity",
    badge: "// BRAND IDENTITY & STRATEGY",
    title: React.createElement(
      React.Fragment,
      null,
      "A brand that makes people ",
      React.createElement("span", { className: "text-zinc-400" }, "remember you.")
    ),
    subtitle:
      "Generic brands compete on price. Strong brands command premium positioning. We build visual identities that make your business instantly recognisable, credible, and impossible to confuse with anyone else.",
    description:
      "Your brand is not just your logo — it's the feeling customers get at every touchpoint. It's why some businesses charge 3x more and still win the deal. We create brand identity systems that communicate expertise, build immediate trust, and make you the obvious choice in your market.",
    features: [
      {
        title: "Logo & Visual Identity",
        description:
          "A distinctive mark that represents your business clearly and looks exceptional at any size.",
      },
      {
        title: "Brand Strategy & Positioning",
        description:
          "A clear articulation of who you serve, how you're different, and why customers should choose you.",
      },
      {
        title: "Colour & Typography System",
        description:
          "A professional visual language applied consistently across every customer touchpoint.",
      },
      {
        title: "Brand Voice & Messaging",
        description:
          "The words, tone, and key messages that resonate with your ideal customers.",
      },
      {
        title: "Marketing Assets",
        description:
          "Business cards, email signatures, social media templates, and presentation decks — all on-brand.",
      },
      {
        title: "Brand Guidelines",
        description:
          "A comprehensive guide so your team and partners always represent your brand correctly.",
      },
    ],
    deliverables: [
      "Brand strategy document",
      "Logo suite (all formats & variations)",
      "Colour & typography system",
      "Brand voice & messaging guide",
      "Marketing asset templates",
      "Brand guidelines document",
      "Organised asset delivery",
    ],
    technologies: [],
    timeline: "3–6 weeks",
    startingPrice: "From $4,500",
    processSteps: [
      {
        step: 1,
        title: "Brand Discovery",
        description:
          "We explore your business, your customers, your competition, and what you stand for.",
      },
      {
        step: 2,
        title: "Strategy & Direction",
        description:
          "Brand positioning, messaging framework, and visual direction — presented before design begins.",
      },
      {
        step: 3,
        title: "Identity Design",
        description:
          "Logo concepts, colour palette, and typography — refined through structured feedback rounds.",
      },
      {
        step: 4,
        title: "Delivery & Rollout",
        description:
          "Final assets delivered with guidelines, templates, and an action plan for rollout.",
      },
    ],
  },

  "ecommerce": {
    id: "ecommerce",
    badge: "// E-COMMERCE SOLUTIONS",
    title: React.createElement(
      React.Fragment,
      null,
      "Turn your store into a ",
      React.createElement("span", { className: "text-zinc-400" }, "revenue engine.")
    ),
    subtitle:
      "Most online stores lose sales at every step — slow loading, confusing checkout, no trust signals. We build e-commerce experiences that remove every barrier between your customer and their purchase.",
    description:
      "The difference between a mediocre online store and a great one is not the platform — it's the experience. We design and build e-commerce stores that load fast, present products beautifully, make checkout frictionless, and bring customers back. Whether you're launching a new store or fixing a failing one, we treat your store as the revenue-generating business it should be.",
    features: [
      {
        title: "Conversion-Optimised Checkout",
        description:
          "A frictionless buying experience that reduces cart abandonment and increases completed orders.",
      },
      {
        title: "Product Discovery & Search",
        description:
          "Customers find what they're looking for fast — with smart filtering, search, and recommendations.",
      },
      {
        title: "Trust Signals Throughout",
        description:
          "Reviews, guarantees, security badges, and social proof placed where they make the biggest impact.",
      },
      {
        title: "Mobile Shopping Excellence",
        description:
          "Designed for thumb-friendly browsing and one-tap checkout on every mobile device.",
      },
      {
        title: "Inventory & Order Management",
        description:
          "A clean backend that makes managing products, stock levels, and orders effortless.",
      },
      {
        title: "Repeat Purchase Automation",
        description:
          "Automated emails for abandoned carts, post-purchase follow-ups, and loyalty incentives.",
      },
    ],
    deliverables: [
      "Custom e-commerce store design",
      "Product catalogue setup",
      "Payment gateway integration",
      "Inventory management system",
      "Abandoned cart recovery",
      "Analytics & conversion tracking",
      "Staff training & documentation",
    ],
    technologies: [],
    timeline: "6–12 weeks",
    startingPrice: "From $7,500",
    processSteps: [
      {
        step: 1,
        title: "Store Audit & Strategy",
        description:
          "We analyse your current store (or plan), identify conversion barriers, and design the fix.",
      },
      {
        step: 2,
        title: "Experience Design",
        description:
          "Every product page, category, and checkout step designed to maximise conversion.",
      },
      {
        step: 3,
        title: "Build & Integrate",
        description:
          "Store built with payments, inventory, and automation connected and tested thoroughly.",
      },
      {
        step: 4,
        title: "Launch & Optimise",
        description:
          "Live with tracking in place — we monitor performance and improve conversion continuously.",
      },
    ],
  },
};

// Flat list for navigation and overview pages
export const SERVICES_LIST = [
  {
    id: "website-development",
    href: "/services/website-development",
    title: "Website Development",
    desc: "Your #1 sales tool, built to convert visitors into customers.",
    icon: "Globe",
  },
  {
    id: "web-applications",
    href: "/services/web-applications",
    title: "Web Applications",
    desc: "Custom platforms built around exactly how your business works.",
    icon: "Layout",
  },
  {
    id: "saas-development",
    href: "/services/saas-development",
    title: "SaaS Development",
    desc: "Turn your software idea into recurring, scalable revenue.",
    icon: "Layers",
  },
  {
    id: "ai-automation",
    href: "/services/ai-automation",
    title: "AI & Automation",
    desc: "Eliminate manual work and let your team focus on growth.",
    icon: "Cpu",
  },
  {
    id: "ui-ux-design",
    href: "/services/ui-ux-design",
    title: "UI/UX Design",
    desc: "Design that builds trust instantly and drives customers to act.",
    icon: "Figma",
  },
  {
    id: "seo-growth",
    href: "/services/seo-growth",
    title: "SEO & Organic Growth",
    desc: "Rank for buyer-intent searches and compound inbound leads.",
    icon: "TrendingUp",
  },
  {
    id: "brand-identity",
    href: "/services/brand-identity",
    title: "Brand Identity",
    desc: "A brand that commands authority and earns immediate trust.",
    icon: "Palette",
  },
  {
    id: "ecommerce",
    href: "/services/ecommerce",
    title: "E-Commerce Solutions",
    desc: "Remove every barrier between your customer and their purchase.",
    icon: "ShoppingBag",
  },
  {
    id: "maintenance-support",
    href: "/services/maintenance-support",
    title: "Maintenance & Support",
    desc: "Your digital infrastructure, always fast, secure, and growing.",
    icon: "Shield",
  },
];
