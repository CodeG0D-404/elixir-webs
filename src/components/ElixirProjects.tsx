"use client";

import { useState } from "react";
import Image from "next/image";

const PROJECTS = {
    websites: [
        {
            name: "Nova Fitness",
            image: "/assets/projects/nova-fitness.webp",

            overview: {
                industry: "Fitness",
                type: "Marketing Website",
                duration: "4 Weeks",
                services: [
                    "Website Design",
                    "Development",
                    "SEO",
                ],
            },

            challenge:
                "Nova Fitness needed a premium online presence that reflected the quality of its coaching services. Their previous website lacked a clear value proposition, loaded slowly, and wasn't converting visitors into enquiries.",

            solution: [
                "Designed a modern custom interface",
                "Built a responsive component system",
                "Improved page speed and accessibility",
                "Created clear lead-generation pathways",
            ],

            results: [
                "Premium brand presentation",
                "Improved mobile experience",
                "SEO-ready architecture",
                "Optimized for future growth",
            ],
        },

        {
            name: "Apex Logistics",
            image: "/assets/projects/apex-logistics.webp",

            overview: {
                industry: "Logistics",
                type: "Corporate Website",
                duration: "6 Weeks",
                services: [
                    "Website Design",
                    "Development",
                    "CMS Integration",
                    "SEO",
                ],
            },

            challenge:
                "Apex Logistics required a modern corporate website that communicated trust, showcased its nationwide logistics network, and simplified enquiries from potential enterprise clients.",

            solution: [
                "Created a clean enterprise-focused interface",
                "Improved navigation and information hierarchy",
                "Integrated a scalable CMS",
                "Optimized performance across all devices",
            ],

            results: [
                "Stronger corporate presence",
                "Simplified customer enquiries",
                "Improved mobile usability",
                "Future-ready content management",
            ],
        },

        {
            name: "Lumina Health",
            image: "/assets/projects/lumina-health.webp",

            overview: {
                industry: "Healthcare",
                type: "Corporate Website",
                duration: "5 Weeks",
                services: [
                    "UI/UX Design",
                    "Website Development",
                    "Appointment Integration",
                    "SEO",
                ],
            },

            challenge:
                "Lumina Health wanted a trustworthy digital presence that clearly communicated its healthcare services while making appointment booking easier for patients.",

            solution: [
                "Designed a patient-focused experience",
                "Improved accessibility and readability",
                "Integrated appointment workflows",
                "Implemented SEO best practices",
            ],

            results: [
                "Professional healthcare branding",
                "Improved patient experience",
                "Simplified appointment process",
                "Accessible across all devices",
            ],
        },
    ],

    dashboards: [
        {
            name: "Analytics Pro",
            image: "/assets/projects/analytics-pro.webp",

            overview: {
                industry: "Business Intelligence",
                type: "Analytics Dashboard",
                duration: "8 Weeks",
                services: [
                    "Dashboard UI",
                    "Data Visualization",
                    "Reporting",
                    "Analytics",
                ],
            },

            challenge:
                "The client struggled to monitor business performance because data was spread across multiple platforms with no centralized reporting system.",

            solution: [
                "Built a centralized analytics dashboard",
                "Created interactive visual reports",
                "Designed intuitive KPI widgets",
                "Implemented responsive layouts",
            ],

            results: [
                "Centralized business insights",
                "Simplified reporting workflows",
                "Improved decision making",
                "Real-time performance visibility",
            ],
        },

        {
            name: "CRM Dashboard",
            image: "/assets/projects/crm-dashboard.webp",

            overview: {
                industry: "Customer Relationship Management",
                type: "Admin Dashboard",
                duration: "7 Weeks",
                services: [
                    "Dashboard Design",
                    "CRM Development",
                    "Reporting",
                    "Automation",
                ],
            },

            challenge:
                "Managing customer records manually created inefficiencies and slowed internal operations as the business continued to grow.",

            solution: [
                "Designed a streamlined CRM interface",
                "Built role-based dashboards",
                "Automated repetitive workflows",
                "Integrated reporting features",
            ],

            results: [
                "More efficient operations",
                "Improved customer management",
                "Reduced manual work",
                "Scalable internal platform",
            ],
        },
    ],

    automation: [
        {
            name: "Lead Qualification AI",
            image: "/assets/projects/dummy.png",

            overview: {
                industry: "Sales Automation",
                type: "AI Workflow",
                duration: "3 Weeks",
                services: [
                    "AI Integration",
                    "Workflow Automation",
                    "CRM Integration",
                ],
            },

            challenge:
                "Sales teams were spending too much time manually reviewing and qualifying incoming leads before follow-up.",

            solution: [
                "Implemented AI-powered lead qualification",
                "Connected CRM workflows",
                "Automated lead routing",
                "Created intelligent follow-up logic",
            ],

            results: [
                "Faster lead processing",
                "Reduced manual effort",
                "Improved sales efficiency",
                "Scalable automation workflows",
            ],
        },
    ],

    saas: [
        {
            name: "Client Portal",
            image: "/assets/projects/dummy.png",

            overview: {
                industry: "Software as a Service",
                type: "SaaS Platform",
                duration: "12 Weeks",
                services: [
                    "Product Design",
                    "Platform Development",
                    "Authentication",
                    "Subscription System",
                ],
            },

            challenge:
                "The client needed a scalable SaaS platform where customers could securely manage subscriptions, projects, and account information from a single portal.",

            solution: [
                "Designed a modern SaaS experience",
                "Implemented secure authentication",
                "Integrated subscription management",
                "Built a scalable architecture",
            ],

            results: [
                "Production-ready SaaS platform",
                "Improved customer self-service",
                "Scalable infrastructure",
                "Future-ready product foundation",
            ],
        },
    ],
};

export default function ElixirProjects() {
    type Tab = "overview" | "challenge" | "solution" | "results";

    const [openFolder, setOpenFolder] = useState("websites");

    const [selectedProject, setSelectedProject] = useState(
        PROJECTS.websites[0]
    );

    const [activeTab, setActiveTab] = useState<Tab>("overview");    

    const toggleFolder = (folder: string) => {
        setOpenFolder(openFolder === folder ? "" : folder);
    };

    return (
        <section
            id="projects"
            className="relative min-h-screen flex items-center overflow-hidden"
        >
            <div className="container-elixir">

                {/* Header */}

                <div className="mb-8">

                    <div className="font-mono text-xs tracking-[0.25em] text-ruby-red uppercase mb-5">
            // ELIXIR_PROJECTS
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold">
                        Built for real businesses.
                    </h2>

                    <p className="mt-4 max-w-xl text-zinc-400 text-sm md:text-base">
                        Explore selected projects across websites,
                        dashboards, AI automation, and SaaS platforms.
                    </p>

                </div>

                {/* Main Layout */}

                <div className="space-y-6">

                    {/* TOP ROW */}

                    <div className="grid lg:grid-cols-12 gap-6">

                        {/* PROJECT EXPLORER */}

                        <div className="lg:col-span-3">

                            <div className="h-[500px] rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl overflow-hidden">

                                <div className="px-5 py-4 border-b border-white/10">
                                    <span className="font-mono text-sm tracking-wider text-zinc-300">
                                        PROJECT EXPLORER
                                    </span>
                                </div>

                                <div className="p-5 font-mono text-sm">

                                    {/* Websites */}

                                    <button
                                        onClick={() => toggleFolder("websites")}
                                        className="w-full text-left text-zinc-300 hover:text-white"
                                    >
                                        {openFolder === "websites" ? "▼" : "▶"} Websites
                                    </button>

                                    {openFolder === "websites" && (
                                        <div className="ml-5 mt-3 space-y-2">

                                            {PROJECTS.websites.map((project) => (
                                                <button
                                                    key={project.name}
                                                    onClick={() => {
                                                        setSelectedProject(project);
                                                        setActiveTab("overview");
                                                    }}
                                                    className={`block w-full text-left rounded px-2 py-1 transition ${selectedProject.name === project.name
                                                        ? "bg-ruby-red/10 text-white"
                                                        : "text-zinc-400 hover:text-white"
                                                        }`}
                                                >
                                                    ├─ {project.name}
                                                </button>
                                            ))}

                                        </div>
                                    )}

                                    {/* Dashboards */}

                                    <div className="mt-5">

                                        <button
                                            onClick={() => toggleFolder("dashboards")}
                                            className="w-full text-left text-zinc-300 hover:text-white"
                                        >
                                            {openFolder === "dashboards" ? "▼" : "▶"} Dashboards
                                        </button>

                                        {openFolder === "dashboards" && (
                                            <div className="ml-5 mt-3 space-y-2">

                                                {PROJECTS.dashboards.map((project) => (
                                                    <button
                                                        key={project.name}
                                                        onClick={() => {
                                                            setSelectedProject(project);
                                                            setActiveTab("overview");
                                                        }}
                                                        className={`block w-full text-left rounded px-2 py-1 transition ${selectedProject.name === project.name
                                                            ? "bg-ruby-red/10 text-white"
                                                            : "text-zinc-400 hover:text-white"
                                                            }`}
                                                    >
                                                        ├─ {project.name}
                                                    </button>
                                                ))}

                                            </div>
                                        )}

                                    </div>

                                    {/* AI */}

                                    <div className="mt-5">

                                        <button
                                            onClick={() => toggleFolder("automation")}
                                            className="w-full text-left text-zinc-300 hover:text-white"
                                        >
                                            {openFolder === "automation" ? "▼" : "▶"} AI Automation
                                        </button>

                                        {openFolder === "automation" && (
                                            <div className="ml-5 mt-3 space-y-2">

                                                {PROJECTS.automation.map((project) => (
                                                    <button
                                                        key={project.name}
                                                        onClick={() => {
                                                            setSelectedProject(project);
                                                            setActiveTab("overview");
                                                        }}
                                                        className={`block w-full text-left rounded px-2 py-1 transition ${selectedProject.name === project.name
                                                            ? "bg-ruby-red/10 text-white"
                                                            : "text-zinc-400 hover:text-white"
                                                            }`}
                                                    >
                                                        ├─ {project.name}
                                                    </button>
                                                ))}

                                            </div>
                                        )}

                                    </div>

                                    {/* SaaS */}

                                    <div className="mt-5">

                                        <button
                                            onClick={() => toggleFolder("saas")}
                                            className="w-full text-left text-zinc-300 hover:text-white"
                                        >
                                            {openFolder === "saas" ? "▼" : "▶"} SaaS Platforms
                                        </button>

                                        {openFolder === "saas" && (
                                            <div className="ml-5 mt-3 space-y-2">

                                                {PROJECTS.saas.map((project) => (
                                                    <button
                                                        key={project.name}
                                                        onClick={() => {
                                                            setSelectedProject(project);
                                                            setActiveTab("overview");
                                                        }}
                                                        className={`block w-full text-left rounded px-2 py-1 transition ${selectedProject.name === project.name
                                                            ? "bg-ruby-red/10 text-white"
                                                            : "text-zinc-400 hover:text-white"
                                                            }`}
                                                    >
                                                        ├─ {project.name}
                                                    </button>
                                                ))}

                                            </div>
                                        )}

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* PROJECT PREVIEW */}

                        <div className="lg:col-span-9">

                            <div className="h-[500px] rounded-2xl border border-white/10 bg-black/60 overflow-hidden">

                                <div className="px-5 py-4 border-b border-white/10">
                                    <span className="font-mono text-sm tracking-wider text-zinc-300">
                                        PROJECT PREVIEW
                                    </span>
                                </div>

                                <div className="h-[calc(100%-57px)] p-5">

                                    <div className="h-full overflow-hidden rounded-xl border border-white/10">

                                        <Image
                                            src={selectedProject.image}
                                            alt={selectedProject.name}
                                            width={1600}
                                            height={900}
                                            className="
                w-full
                h-full
                object-cover
                transition-all
                duration-500
              "
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* README */}

                    <div className="rounded-2xl border border-white/10 bg-black/60 overflow-hidden">

                        {/* Header */}

                        <div className="border-b border-white/10">

                            <div className="flex">

                                {[
                                    "overview",
                                    "challenge",
                                    "solution",
                                    "results",
                                ].map((tab) => (

                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab as any)}
                                        className={`px-6 py-4 font-mono text-sm capitalize transition
          ${activeTab === tab
                                                ? "text-white border-b-2 border-ruby-red bg-white/[0.02]"
                                                : "text-zinc-500 hover:text-white"
                                            }`}
                                    >
                                        {tab}
                                    </button>

                                ))}

                            </div>

                        </div>

                        {/* Content */}

                        <div className="p-8 min-h-[260px]">

                            {activeTab === "overview" && (

                                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                                    <div>
                                        <div className="font-mono text-ruby-red mb-2">
                                            Project
                                        </div>

                                        <div>{selectedProject.name}</div>
                                    </div>

                                    <div>
                                        <div className="font-mono text-ruby-red mb-2">
                                            Industry
                                        </div>

                                        <div>{selectedProject.overview.industry}</div>
                                    </div>

                                    <div>
                                        <div className="font-mono text-ruby-red mb-2">
                                            Type
                                        </div>

                                        <div>{selectedProject.overview.type}</div>
                                    </div>

                                    <div>
                                        <div className="font-mono text-ruby-red mb-2">
                                            Timeline
                                        </div>

                                        <div>{selectedProject.overview.duration}</div>
                                    </div>

                                </div>

                            )}

                            {activeTab === "challenge" && (

                                <div className="max-w-4xl text-zinc-300 leading-8 text-lg">
                                    {selectedProject.challenge}
                                </div>

                            )}

                            {activeTab === "solution" && (

                                <ul className="grid md:grid-cols-2 gap-5">

                                    {selectedProject.solution.map((item: string) => (

                                        <li
                                            key={item}
                                            className="rounded-xl border border-white/10 bg-black/40 px-5 py-4"
                                        >
                                            <span className="text-ruby-red mr-3">✓</span>
                                            {item}
                                        </li>

                                    ))}

                                </ul>

                            )}

                            {activeTab === "results" && (

                                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                                    {selectedProject.results.map((item: string) => (

                                        <div
                                            key={item}
                                            className="rounded-xl border border-white/10 bg-black/40 p-6"
                                        >
                                            <div className="text-ruby-red text-2xl mb-3">
                                                ✓
                                            </div>

                                            <div className="text-zinc-200">
                                                {item}
                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}