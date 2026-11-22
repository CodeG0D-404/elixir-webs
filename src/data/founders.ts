export interface Founder {
  id: string;
  name: string;
  designation: string;
  backgroundTag?: string;
  bio: string[];
  focusAreas: string[];
  photoPlaceholder: {
    initials: string;
    label: string;
  };
  imageSrc?: string; // Prepared for when actual photographs are provided
}

export const FOUNDERS: Founder[] = [
  {
    id: "surajit-shill",
    name: "Surajit Shill",
    designation: "Founder",
    backgroundTag: "Digital Engineering & Product Strategy",
    photoPlaceholder: {
      initials: "SS",
      label: "Founder Portrait — Surajit Shill",
    },
    imageSrc: "/founders/surajit-shill.jpg",
    bio: [
      "Surajit Shill is a co-founder of Elixir Webs, leading digital strategy and engineering direction. He focuses on creating high-performance digital architectures and custom platforms that solve tangible business challenges.",
      "With an emphasis on performance, clean technology stacks, and modern design principles, Surajit works directly with clients to translate business requirements into dependable, scalable web experiences.",
    ],
    focusAreas: [
      "Digital Product Strategy",
      "Modern Web Architecture",
      "Scalable Systems & Performance",
      "Client Technical Alignment",
    ],
  },
  {
    id: "vijay-kumar",
    name: "Vijay Kumar",
    designation: "Founder",
    backgroundTag: "Ex-Merchant Navy Officer & Maritime Faculty",
    photoPlaceholder: {
      initials: "VK",
      label: "Founder Portrait — Vijay Kumar",
    },
    imageSrc: "/founders/vijay-kumar.jpg",
    bio: [
      "Vijay Kumar brings a distinctive background to Elixir Webs as a former Merchant Navy Officer and maritime faculty member. His career in maritime operations and professional education instilled a disciplined, process-oriented mindset toward technical execution.",
      "At Elixir Webs, Vijay channels maritime-grade rigor, structured coordination, and procedural excellence into project delivery and studio operations, ensuring that client initiatives are executed with precision, reliability, and clear accountability.",
    ],
    focusAreas: [
      "Operational Rigor & Governance",
      "Process Architecture",
      "Strategic Oversight",
      "Quality Assurance & Reliability",
    ],
  },
  {
    id: "sitesh-singh",
    name: "Sitesh Singh",
    designation: "Founder",
    backgroundTag: "Business Solutions & Client Growth",
    photoPlaceholder: {
      initials: "SS",
      label: "Founder Portrait — Sitesh Singh",
    },
    imageSrc: "/founders/sitesh-singh.jpg",
    bio: [
      "Sitesh Singh is a co-founder of Elixir Webs, dedicated to business digitalization and strategic client partnerships. He collaborates closely with founders, growing enterprises, and established organizations to uncover growth opportunities.",
      "Sitesh guides clients through their digital transformation journey, ensuring that every technological investment aligns with long-term commercial goals, customer experience standards, and sustainable business value.",
    ],
    focusAreas: [
      "Business Digitalization",
      "Client Partnership Strategy",
      "Solution Scoping & Growth",
      "Commercial Architecture",
    ],
  },
];
