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
      React.createElement("span", { className: "text-[#9B111E]" }, "primary sales engine.")
    ),
    subtitle:
      "Most business websites lose potential clients through slow load speeds, cluttered layouts, and confusing messaging. We engineer custom, conversion-focused websites that position your business as an industry leader.",
    description:
      "Your website works around the clock. A slow, generic, or outdated presence sends prospective clients directly to your competitors. At Elixir Webs, we design and build custom websites using Next.js and TypeScript that load in under 2 seconds, rank for buyer-intent search queries, and guide visitors toward booking a call or initiating an inquiry.",
    features: [
      {
        title: "Conversion-Focused Architecture",
        description:
          "Every layout, heading, and call-to-action is structured to guide visitors toward booking a consultation or requesting a quote.",
      },
      {
        title: "Sub-2-Second Load Times",
        description:
          "Compiled for global edge CDN networks, ensuring instant rendering across mobile and desktop devices worldwide.",
      },
      {
        title: "Built-In Technical SEO",
        description:
          "Clean semantic markup, OpenGraph social cards, structured JSON-LD schema, and lightning-fast Core Web Vitals.",
      },
      {
        title: "Intuitive Content Control",
        description:
          "Easily manage blog articles, case studies, and team profiles without requiring developer intervention for every edit.",
      },
      {
        title: "Mobile-First Responsiveness",
        description:
          "Designed with thumb-friendly navigation and flawless typography across smartphones, tablets, and wide monitors.",
      },
      {
        title: "Analytics & Lead Tracking",
        description:
          "Clear visibility into traffic sources, user engagement, and goal conversion funnels to support data-backed business decisions.",
      },
    ],
    deliverables: [
      "Custom responsive design (100% bespoke, zero templates)",
      "Mobile-first frontend engineered with Next.js and TypeScript",
      "Full technical SEO configuration and metadata hierarchy",
      "Lead capture forms connected to your business email / CRM",
      "Analytics setup with privacy-compliant visitor telemetry",
      "30-day post-launch warranty and technical support",
      "Full source code and repository ownership transfer",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel Edge"],
    timeline: "3–6 weeks",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Discovery & Requirements",
        description:
          "We analyze your business model, customer profiles, and competitive landscape to establish concrete goals.",
      },
      {
        step: 2,
        title: "Design & UX Prototype",
        description:
          "Custom wireframes and interactive Figma prototypes reviewed until every screen matches your brand vision.",
      },
      {
        step: 3,
        title: "Custom Build & QA",
        description:
          "Frontend development, component styling, cross-device testing, and Core Web Vitals optimization.",
      },
      {
        step: 4,
        title: "Launch & Handover",
        description:
          "DNS configuration, SSL security setup, analytics verification, and complete team training.",
      },
    ],
  },

  "web-applications": {
    id: "web-applications",
    badge: "// CUSTOM BUSINESS SOFTWARE",
    title: React.createElement(
      React.Fragment,
      null,
      "Platforms engineered around ",
      React.createElement("span", { className: "text-[#9B111E]" }, "how your business works.")
    ),
    subtitle:
      "Off-the-shelf software forces your team to adapt to rigid external workflows. We build custom web applications and internal portals that eliminate operational bottlenecks.",
    description:
      "Disjointed spreadsheets, manual communication, and fragmented software tools slow down growth. Elixir Webs designs and builds secure, scalable web applications — client portals, operations dashboards, inventory systems, and partner platforms — that streamline operations and elevate client trust.",
    features: [
      {
        title: "Tailored Business Logic",
        description:
          "Every operational rule, calculation, approval flow, and custom permission set is accommodated without workarounds.",
      },
      {
        title: "Real-Time Data Visibility",
        description:
          "Live information dashboards allowing management and operational teams to act instantly on orders, leads, and tasks.",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Granular permission layers ensuring administrators, staff, clients, and partners access only their authorized views.",
      },
      {
        title: "Third-Party Tool Integrations",
        description:
          "Connect seamlessly with CRMs, payment gateways, messaging APIs, databases, and existing accounting software.",
      },
      {
        title: "Enterprise-Grade Security",
        description:
          "Robust session authentication, encrypted data storage, and compliance with modern data privacy standards.",
      },
      {
        title: "Cross-Device Accessibility",
        description:
          "Responsive layouts ensuring your staff and clients can operate seamlessly from office desktops or on-the-go mobile devices.",
      },
    ],
    deliverables: [
      "Custom web application tailored to your business operations",
      "Granular user authentication and permission architecture",
      "Third-party API and payment gateway integrations",
      "Administrative control dashboard and reporting widgets",
      "Automated notification pipelines (email, webhooks, SMS)",
      "Comprehensive system documentation and team training",
      "Continuous support and scaling maintenance agreement",
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    timeline: "6–14 weeks",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Workflow Audit",
        description:
          "We map your existing business processes, data flows, and team interactions to blueprint the platform.",
      },
      {
        step: 2,
        title: "System Architecture & UI",
        description:
          "We design database schemas, API specs, and high-fidelity screen mockups before writing application code.",
      },
      {
        step: 3,
        title: "Sprint-Based Engineering",
        description:
          "Development delivered in bi-weekly milestones with live staging environments for continuous team review.",
      },
      {
        step: 4,
        title: "Deployment & Training",
        description:
          "Production deployment with monitoring telemetry, staff onboarding, and ongoing technical maintenance.",
      },
    ],
  },

  "saas-development": {
    id: "saas-development",
    badge: "// SAAS PRODUCT ENGINEERING",
    title: React.createElement(
      React.Fragment,
      null,
      "Turn your product idea into ",
      React.createElement("span", { className: "text-[#9B111E]" }, "sustainable software revenue.")
    ),
    subtitle:
      "Transforming a software vision into a dependable SaaS business requires more than just code. We engineer multi-tenant platforms with automated billing, user onboarding, and scalable architectures.",
    description:
      "Building a software product is demanding. Execution challenges — clunky onboarding, unreliable billing, slow queries, and fragile multi-tenancy — often stall viable ideas. Elixir Webs builds SaaS platforms with solid foundations: intuitive onboarding that gets users to immediate value, automated billing, and clean cloud architecture designed to scale.",
    features: [
      {
        title: "Automated Subscription Billing",
        description:
          "Recurring monthly/annual billing, tiered plans, usage tracking, proration, and automated failed payment recovery.",
      },
      {
        title: "Frictionless Onboarding",
        description:
          "Intuitive signup flows and self-guided product walkthroughs designed to maximize trial-to-paid conversion.",
      },
      {
        title: "Multi-Tenant Architecture",
        description:
          "Isolated workspace environments, custom organization branding, and secure data separation.",
      },
      {
        title: "Business Metrics Dashboard",
        description:
          "Real-time visibility into MRR, churn, customer retention, feature usage, and active subscriber health.",
      },
      {
        title: "Customer Developer APIs",
        description:
          "Documented REST endpoints and webhooks allowing your enterprise clients to integrate your tool into their stacks.",
      },
      {
        title: "Scalable Cloud Infrastructure",
        description:
          "Engineered using serverless and containerized services that automatically scale as user demand grows.",
      },
    ],
    deliverables: [
      "Production-ready SaaS web application",
      "Automated subscription billing integration",
      "User authentication and multi-tenant organization logic",
      "Interactive onboarding flow and user dashboard",
      "Super-admin oversight and platform metrics panel",
      "API documentation and webhook infrastructure",
      "Pre-launch security audit and cloud deployment",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe API", "Node.js"],
    timeline: "10–18 weeks",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Product Strategy & MVP Scope",
        description:
          "We define your core value proposition, user personas, monetization model, and lean MVP scope.",
      },
      {
        step: 2,
        title: "UX Architecture & Wireframes",
        description:
          "We map the customer journey from registration to daily engagement through clickable prototypes.",
      },
      {
        step: 3,
        title: "Full-Stack Build",
        description:
          "Engineering core functionality, subscription webhooks, authentication, and database schemas.",
      },
      {
        step: 4,
        title: "Launch & Customer Iteration",
        description:
          "Deployment with error logging and analytics, preparing your platform to acquire and retain early adopters.",
      },
    ],
  },

  "ai-automation": {
    id: "ai-automation",
    badge: "// AI & BUSINESS AUTOMATION",
    title: React.createElement(
      React.Fragment,
      null,
      "Automate manual workflows and ",
      React.createElement("span", { className: "text-[#9B111E]" }, "reclaim team productivity.")
    ),
    subtitle:
      "Every hour your staff spends on repetitive data entry, file sorting, and manual follow-ups is an hour lost from business growth. We build practical automations that save time and eliminate errors.",
    description:
      "Artificial intelligence and automation are practical tools for operational efficiency. Companies that automate lead capture, document processing, internal triaging, and report generation gain a significant advantage in speed and cost. Elixir Webs implements reliable, measurable automations that integrate directly with your existing software stack.",
    features: [
      {
        title: "Automated Lead Intake & Triage",
        description:
          "Capture, validate, score, and route inbound inquiries to the appropriate team members instantly without manual delays.",
      },
      {
        title: "Document Parsing & Data Extraction",
        description:
          "Automatically parse invoices, contracts, proposals, and forms into structured database records.",
      },
      {
        title: "Intelligent Customer Query Assistants",
        description:
          "Automate responses to frequent customer questions 24/7, escalating complex inquiries to staff with full context.",
      },
      {
        title: "Automated Management Reporting",
        description:
          "Compile weekly and monthly operational reports from multiple tools automatically without spreadsheet wrestling.",
      },
      {
        title: "Cross-Platform Workflow Sync",
        description:
          "Connect marketing tools, CRMs, project boards, and accounting software to keep all records synchronized.",
      },
      {
        title: "Domain-Specific Knowledge Retrieval",
        description:
          "Equip your internal staff with an intelligent search console trained on your company SOPs and product catalogs.",
      },
    ],
    deliverables: [
      "Custom business workflow automations",
      "Document extraction and processing pipelines",
      "Intelligent lead capture and routing system",
      "API integrations between your software tools",
      "Monitoring dashboard with error alerting",
      "Staff handover training and operational guide",
      "Ongoing maintenance and pipeline optimization",
    ],
    technologies: ["Python", "Node.js", "REST APIs", "Cloud Functions"],
    timeline: "4–10 weeks",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Operational Audit",
        description:
          "We analyze your team's daily repetitive tasks to identify the highest-return automation opportunities.",
      },
      {
        step: 2,
        title: "Pipeline Blueprint",
        description:
          "We design the logic trees, error fallbacks, and data validation rules to ensure production reliability.",
      },
      {
        step: 3,
        title: "Integration & Testing",
        description:
          "We build and rigorously test workflows against edge cases before integrating with your live business data.",
      },
      {
        step: 4,
        title: "Deployment & Monitoring",
        description:
          "Launched with real-time alerting and performance dashboards to track time saved and system health.",
      },
    ],
  },

  "ui-ux-design": {
    id: "ui-ux-design",
    badge: "// DESIGN & USER EXPERIENCE",
    title: React.createElement(
      React.Fragment,
      null,
      "Interfaces that command authority and ",
      React.createElement("span", { className: "text-[#9B111E]" }, "drive conversions.")
    ),
    subtitle:
      "Prospective clients judge your credibility in milliseconds. An outdated or clunky design sends them straight to competitors. We create modern, intuitive digital experiences that build immediate trust.",
    description:
      "Design is an essential business driver. Visual hierarchy, button placement, typography, and spacing directly influence whether a visitor stays, trusts your capability, and reaches out. We unite research, clean aesthetics, and conversion principles to design interfaces that feel effortless to use.",
    features: [
      {
        title: "Research-Backed User Journeys",
        description:
          "We evaluate how your target clients evaluate, navigate, and make decisions before designing screens.",
      },
      {
        title: "Modern, Minimal Visual Craft",
        description:
          "Inter typography, strict alignment grids, and purposeful ruby accents inspired by leading digital products.",
      },
      {
        title: "Frictionless Conversion Pathways",
        description:
          "Clear calls-to-action and intuitive information architecture that eliminate cognitive friction.",
      },
      {
        title: "Interactive Clickable Prototypes",
        description:
          "Experience and test the exact user flows in Figma before development begins, ensuring complete alignment.",
      },
      {
        title: "Comprehensive Design System",
        description:
          "Modular components, typography tokens, and color palettes that keep all present and future assets unified.",
      },
      {
        title: "Developer-Ready Handoff",
        description:
          "Organized Figma files with responsive constraints, auto-layouts, and complete asset exports.",
      },
    ],
    deliverables: [
      "User journey maps and site architecture blueprint",
      "Low-fidelity wireframes validating key user flows",
      "High-fidelity visual UI designs for all breakpoints",
      "Interactive clickable Figma prototype",
      "Comprehensive design system with typography and component tokens",
      "Developer-ready specifications and exported assets",
    ],
    technologies: ["Figma", "Design Tokens", "Auto Layout", "Component Systems"],
    timeline: "3–8 weeks",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "User & Competitor Research",
        description:
          "We study your target customers, industry benchmarks, and brand goals to set design parameters.",
      },
      {
        step: 2,
        title: "Wireframing & Information Flow",
        description:
          "We map the layout hierarchy and user journeys to ensure clarity before visual styling.",
      },
      {
        step: 3,
        title: "High-Fidelity Visual Design",
        description:
          "We craft the final screens, micro-interactions, responsive views, and brand touchpoints.",
      },
      {
        step: 4,
        title: "Prototyping & Handoff",
        description:
          "We deliver interactive prototypes, design system documentation, and complete engineering assets.",
      },
    ],
  },

  "seo-growth": {
    id: "seo-growth",
    badge: "// SEARCH VISIBILITY & SEO",
    title: React.createElement(
      React.Fragment,
      null,
      "Be discovered by clients ",
      React.createElement("span", { className: "text-[#9B111E]" }, "actively searching for solutions.")
    ),
    subtitle:
      "If your business doesn't appear when high-intent buyers search for what you offer, you are conceding revenue to competitors. We build technical and content foundations that compound organic search traffic.",
    description:
      "Paid advertising stops the moment you pause the budget. Sustainable organic search visibility builds an enduring business asset. Elixir Webs crafts technical SEO foundations and content architectures designed to capture buyer-intent searches — positioning your business in front of customers who are ready to engage.",
    features: [
      {
        title: "Buyer-Intent Keyword Research",
        description:
          "We identify the exact search queries prospective clients use when evaluating solutions in your sector.",
      },
      {
        title: "Technical SEO Infrastructure",
        description:
          "Core Web Vitals tuning, clean URL structures, XML sitemaps, canonical tags, and structured schema markup.",
      },
      {
        title: "Content Strategy & Information Architecture",
        description:
          "Structuring service pages and educational articles to address high-value customer questions and rank authoritatively.",
      },
      {
        title: "Mobile Usability & Speed Optimization",
        description:
          "Ensuring instant page response times on mobile devices — an essential signal for Google search ranking.",
      },
      {
        title: "Local Search Visibility",
        description:
          "Optimizing Google Business profiles and local search presence for companies targeting regional clients.",
      },
      {
        title: "Transparent Performance Reporting",
        description:
          "Clear periodic reporting tracking keyword rankings, search impressions, organic traffic, and lead inquiries.",
      },
    ],
    deliverables: [
      "Comprehensive technical SEO audit and fix plan",
      "Targeted keyword strategy document",
      "On-page optimization across core service pages",
      "Structured data and JSON-LD schema implementation",
      "Content publishing roadmap",
      "Google Search Console & Analytics configuration",
      "Monthly search visibility and progress reporting",
    ],
    technologies: ["Google Search Console", "Schema.org", "Technical Audit Tools"],
    timeline: "Monthly retainer & ongoing",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Technical Health Audit",
        description:
          "We audit your current domain, indexation status, site speed, and search visibility bottlenecks.",
      },
      {
        step: 2,
        title: "Keyword & Topic Mapping",
        description:
          "We map high-intent queries to your service offerings and build a content prioritization plan.",
      },
      {
        step: 3,
        title: "Implementation & Technical Tuning",
        description:
          "We apply on-page metadata, fix crawl issues, optimize site performance, and configure schemas.",
      },
      {
        step: 4,
        title: "Tracking & Ongoing Growth",
        description:
          "We monitor search indexing, analyze user engagement, and continuously refine rankings.",
      },
    ],
  },

  "brand-identity": {
    id: "brand-identity",
    badge: "// BRANDING & CREATIVE DESIGN",
    title: React.createElement(
      React.Fragment,
      null,
      "A distinctive visual brand that ",
      React.createElement("span", { className: "text-[#9B111E]" }, "commands authority.")
    ),
    subtitle:
      "Generic branding forces companies to compete on price. Strong, consistent brands command trust and higher value. We build cohesive visual identity systems that make your business instantly recognizable.",
    description:
      "Your brand is more than just a logo — it is the impression left across every client touchpoint. A clear, disciplined brand identity communicates professionalism, commands respect, and positions your company as a leader. We design modern brand systems that align your visual presence with your true expertise.",
    features: [
      {
        title: "Distinctive Logo Suite",
        description:
          "Primary logos, responsive marks, and favicon variants crafted for clarity across screens and print.",
      },
      {
        title: "Brand Strategy & Positioning",
        description:
          "A clear definition of your unique value proposition, ideal customer profile, and market differentiation.",
      },
      {
        title: "Cohesive Typography & Color System",
        description:
          "Carefully curated font scales and minimalist color palettes that express modern technical confidence.",
      },
      {
        title: "Tone of Voice & Messaging",
        description:
          "Core messaging guidelines ensuring your company communicates with clarity, confidence, and professionalism.",
      },
      {
        title: "Digital Collateral & Templates",
        description:
          "Presentation slide templates, social media banners, email signatures, and document headers.",
      },
      {
        title: "Comprehensive Brand Guidelines",
        description:
          "A complete reference document ensuring your team and partners represent your brand consistently.",
      },
    ],
    deliverables: [
      "Brand strategy and positioning overview",
      "Logo suite in vector, web, and print formats",
      "Typography and color specifications",
      "Brand voice and messaging guidelines",
      "Digital collateral templates (presentations, headers, social)",
      "Comprehensive PDF brand guidelines manual",
    ],
    technologies: ["Vector Design", "Typography Systems", "Figma Design"],
    timeline: "3–6 weeks",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Brand Discovery",
        description:
          "We explore your business mission, customer expectations, and competitive differentiation.",
      },
      {
        step: 2,
        title: "Concept Exploration",
        description:
          "We present structured moodboards and visual directions for discussion and refinement.",
      },
      {
        step: 3,
        title: "Identity Refinement",
        description:
          "We finalize the logo suite, typography hierarchy, and color tokens through collaborative review.",
      },
      {
        step: 4,
        title: "Asset Delivery & Guidelines",
        description:
          "Complete asset packages delivered alongside an organized brand manual for company-wide use.",
      },
    ],
  },

  "ecommerce": {
    id: "ecommerce",
    badge: "// E-COMMERCE SOLUTIONS",
    title: React.createElement(
      React.Fragment,
      null,
      "Frictionless online stores built for ",
      React.createElement("span", { className: "text-[#9B111E]" }, "repeat revenue.")
    ),
    subtitle:
      "Most e-commerce websites lose customers at every step: slow loading times, clunky product browsing, and complicated checkout flows. We engineer fast, intuitive stores that convert visitors into buyers.",
    description:
      "The difference between an average online store and a high-performing one lies in the details of the shopping experience. We design and build modern e-commerce stores that load instantly, display products cleanly, make purchasing effortless, and keep customers returning. We treat your store as the commercial business engine it is.",
    features: [
      {
        title: "Conversion-Optimized Checkout",
        description:
          "Streamlined, one-page or multi-step checkout flows designed to minimize abandoned carts.",
      },
      {
        title: "Fast Product Discovery",
        description:
          "Instant search, intuitive collection filtering, and structured product categorization.",
      },
      {
        title: "Mobile Shopping Excellence",
        description:
          "Engineered for thumb-friendly navigation and one-tap payment options on every mobile device.",
      },
      {
        title: "Secure Payment Integrations",
        description:
          "Integration with trusted payment gateways supporting cards, UPI, digital wallets, and international currencies.",
      },
      {
        title: "Inventory & Order Management",
        description:
          "A clean, straightforward backend making product catalog updates, stock tracking, and fulfillment easy.",
      },
      {
        title: "Customer Retention Automation",
        description:
          "Automated transactional emails for order confirmations, shipping updates, and cart recovery.",
      },
    ],
    deliverables: [
      "Custom e-commerce store frontend and backend setup",
      "Product catalog and collection organization",
      "Payment gateway and shipping carrier integrations",
      "Mobile-optimized cart and checkout experience",
      "Automated transactional notification templates",
      "Analytics and conversion funnel tracking setup",
      "Staff administration training and operational guide",
    ],
    technologies: ["Next.js", "Headless Commerce", "Payment APIs", "Tailwind CSS"],
    timeline: "5–12 weeks",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Commerce Strategy",
        description:
          "We analyze your product catalog, shipping flows, payment needs, and target customer habits.",
      },
      {
        step: 2,
        title: "Store UX & Product Design",
        description:
          "We design product pages, catalog filters, cart drawers, and checkout screens for optimal conversion.",
      },
      {
        step: 3,
        title: "Development & Integrations",
        description:
          "Building the store, connecting payment gateways, configuring taxes, and testing purchase flows.",
      },
      {
        step: 4,
        title: "Testing & Live Launch",
        description:
          "Complete end-to-end checkout stress testing, staff training, and zero-downtime deployment.",
      },
    ],
  },

  "maintenance-support": {
    id: "maintenance-support",
    badge: "// ONGOING SUPPORT & PARTNERSHIP",
    title: React.createElement(
      React.Fragment,
      null,
      "Your digital infrastructure, ",
      React.createElement("span", { className: "text-[#9B111E]" }, "always fast, secure, and reliable.")
    ),
    subtitle:
      "Launching your platform is just the beginning. Security threats evolve, APIs update, and business needs shift. Our ongoing maintenance retainers keep your digital assets monitored, updated, and performing at their peak.",
    description:
      "An unmaintained website or application is a business risk. Outdated code accumulates vulnerabilities, performance drifts, and broken third-party integrations cost sales. Our maintenance and support plans give you dedicated technical coverage — monitoring systems, applying proactive updates, and making iterative improvements so you never worry about downtime.",
    features: [
      {
        title: "Proactive Uptime & Health Monitoring",
        description:
          "Automated 24/7 monitoring detects outages or errors instantly before your customers are impacted.",
      },
      {
        title: "Regular Security & Dependency Updates",
        description:
          "Systematic dependency patching, SSL renewals, and vulnerability testing to keep platforms secure.",
      },
      {
        title: "Rapid Bug Resolution SLA",
        description:
          "Guaranteed turnaround times for critical issues through a direct technical communication channel.",
      },
      {
        title: "Dedicated Monthly Improvement Hours",
        description:
          "Reserved development hours each month for adding new features, refining copy, and improving workflows.",
      },
      {
        title: "Monthly Performance Audits",
        description:
          "Regular reviews of Core Web Vitals, page load speeds, and database query health with actionable recommendations.",
      },
      {
        title: "Automated Off-Site Backups",
        description:
          "Frequent backups stored in secure, redundant locations with verified one-click recovery protocols.",
      },
    ],
    deliverables: [
      "24/7 uptime and performance monitoring setup",
      "Routine security updates and dependency maintenance",
      "Direct technical support channel with priority SLA",
      "Dedicated monthly engineering and design hours",
      "Monthly health, uptime, and performance report",
      "Regular off-site database and asset backups",
      "Periodic strategic reviews to plan future roadmap items",
    ],
    technologies: ["Uptime Monitoring", "Automated CI/CD", "Security Patching"],
    timeline: "Monthly retainer",
    startingPrice: "Tailored to scope",
    processSteps: [
      {
        step: 1,
        title: "Baseline System Audit",
        description:
          "We examine your current platform architecture, code health, security posture, and server setup.",
      },
      {
        step: 2,
        title: "Monitoring Configuration",
        description:
          "We deploy real-time uptime checks, SSL monitors, and alerting webhooks for our engineering team.",
      },
      {
        step: 3,
        title: "Support Channel Activation",
        description:
          "Your direct communication channel is opened, monthly hours are allocated, and response SLAs are active.",
      },
      {
        step: 4,
        title: "Continuous Maintenance & Growth",
        description:
          "Proactive monthly updates, bug fixes, performance monitoring, and collaborative feature enhancements.",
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
    desc: "Your primary sales engine, built to convert visitors into active clients.",
    icon: "Globe",
  },
  {
    id: "web-applications",
    href: "/services/web-applications",
    title: "Web Applications",
    desc: "Custom platforms and portals built around exactly how your business operates.",
    icon: "Layout",
  },
  {
    id: "saas-development",
    href: "/services/saas-development",
    title: "SaaS Development",
    desc: "Multi-tenant software products engineered for recurring revenue and scalability.",
    icon: "Layers",
  },
  {
    id: "ai-automation",
    href: "/services/ai-automation",
    title: "AI & Automation",
    desc: "Eliminate manual friction and let your team focus on high-value business growth.",
    icon: "Cpu",
  },
  {
    id: "ui-ux-design",
    href: "/services/ui-ux-design",
    title: "UI/UX Design",
    desc: "Minimal, research-backed interfaces that build instant trust and drive action.",
    icon: "Palette",
  },
  {
    id: "seo-growth",
    href: "/services/seo-growth",
    title: "SEO & Organic Growth",
    desc: "Technical foundation and content strategy to rank for buyer-intent queries.",
    icon: "TrendingUp",
  },
  {
    id: "brand-identity",
    href: "/services/brand-identity",
    title: "Brand Identity",
    desc: "A cohesive brand and visual system that commands authority in your market.",
    icon: "Sparkles",
  },
  {
    id: "ecommerce",
    href: "/services/ecommerce",
    title: "E-Commerce Solutions",
    desc: "Fast, frictionless online stores designed for smooth checkout and repeat sales.",
    icon: "ShoppingBag",
  },
  {
    id: "maintenance-support",
    href: "/services/maintenance-support",
    title: "Maintenance & Support",
    desc: "Dedicated ongoing technical support keeping your systems fast, secure, and reliable.",
    icon: "Shield",
  },
];
