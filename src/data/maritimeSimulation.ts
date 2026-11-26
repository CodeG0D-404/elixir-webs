import { brochureLinks, type BrochureKey } from "@/config/brochures";

export interface SimulatorStat {
  value: string;
  label: string;
}

export interface SimulatorOverview {
  id: string;
  anchorId: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  courseMapping: string;
  imoCourse: string;
  stcwCode: string;
  stations: string;
  stationsCompact: string;
  highlights: string;
  badgeCode: string;
}

export interface SimulatorDetail {
  id: string;
  anchorId: string;
  eyebrow: string;
  heading: string;
  description: string;
  courseMapping: string;
  features: string[];
  telemetryMetrics: { label: string; value: string }[];
  consoleModules: string[];
}

export interface InstructorCapability {
  title: string;
  description: string;
}

export interface BrochureItem {
  key: BrochureKey;
  title: string;
  description: string;
  buttonLabel: string;
  filename: string;
  href: string;
  courseTag: string;
}

export const QUICK_STATS: SimulatorStat[] = [
  {
    value: "3",
    label: "simulators",
  },
  {
    value: "1 + 20",
    label: "stations per class",
  },
  {
    value: "0",
    label: "special hardware",
  },
];

export const SIMULATOR_OVERVIEWS: SimulatorOverview[] = [
  {
    id: "gmdss",
    anchorId: "gmdss-simulator",
    name: "GMDSS Simulator",
    shortName: "GMDSS",
    category: "GMDSS · GOC",
    description:
      "Distress, urgency, safety and routine communications on 23 simulated GMDSS consoles.",
    courseMapping: "IMO Model Course 1.25 · STCW A-IV/2",
    imoCourse: "1.25 (GOC)",
    stcwCode: "A-IV/2",
    stations: "1 instructor + 12 trainees",
    stationsCompact: "1 + 12",
    highlights: "23 consoles, live chart, radio conditions",
    badgeCode: "SIM_01 // GOC",
  },
  {
    id: "engine-room",
    anchorId: "engine-room-simulator",
    name: "Engine Room Simulator",
    shortName: "Engine Room",
    category: "ENGINE ROOM · ERS",
    description:
      "A large container vessel's machinery space around a 6S80ME-C9.2 electronically controlled main engine.",
    courseMapping: "IMO Model Course 2.07 · STCW A-III/1 & A-III/2",
    imoCourse: "2.07",
    stcwCode: "A-III/1, A-III/2",
    stations: "1 instructor + 20 trainees",
    stationsCompact: "1 + 20",
    highlights: "18 exercises, 80 faults, ME-C engine",
    badgeCode: "SIM_02 // ERS",
  },
  {
    id: "advanced-igf",
    anchorId: "advanced-igf-simulator",
    name: "Advanced IGF Simulator",
    shortName: "Advanced IGF",
    category: "DUAL-FUEL · IGF",
    description:
      "LNG and LPG bunkering, fuel tank, fuel gas supply and dual-fuel engines, with ESD.",
    courseMapping: "IMO Model Courses 7.13 & 7.14 · STCW A-V/3-2",
    imoCourse: "7.13, 7.14",
    stcwCode: "A-V/3-2",
    stations: "1 instructor + 20 trainees",
    stationsCompact: "1 + 20",
    highlights: "LNG/LPG bunkering, ESD, 28 faults",
    badgeCode: "SIM_03 // IGF",
  },
];

export const SIMULATOR_DETAILS: SimulatorDetail[] = [
  {
    id: "gmdss",
    anchorId: "gmdss-simulator",
    eyebrow: "GENERAL OPERATOR'S CERTIFICATE · IMO MODEL COURSE 1.25",
    heading: "GMDSS practical training station.",
    description:
      "Trainees practise distress alerting, maritime safety information, beacons and routine traffic on consoles drawn and wired like the units on the bridge. The instructor sets radio noise, satellite visibility and equipment faults from one screen.",
    courseMapping: "IMO Model Course 1.25 · STCW A-IV/2",
    features: [
      "VHF, MF/HF DSC, Inmarsat-C and Iridium distress alerts and relays",
      "NAVTEX, SafetyNET and HF MSI reception",
      "406 MHz EPIRB, radar SART and AIS-SART",
      "Voice, DSC, e-mail and telex, LRIT, SSAS and the radio logbook",
    ],
    telemetryMetrics: [
      { label: "equipment consoles", value: "23" },
      { label: "instructor and trainees", value: "1 + 12" },
      { label: "STCW competences", value: "A-IV/2" },
    ],
    consoleModules: [
      "VHF, MF/HF DSC",
      "Inmarsat-C & Iridium",
      "NAVTEX & SafetyNET",
      "406 MHz EPIRB & SART",
      "LRIT, SSAS & Logbook",
      "Radio Noise & Faults",
    ],
  },
  {
    id: "engine-room",
    anchorId: "engine-room-simulator",
    eyebrow: "ENGINE ROOM SIMULATOR · STCW TRAINING",
    heading: "A complete engine room on a standard PC.",
    description:
      "A live machinery space built around a 6S80ME-C9.2 electronically controlled two-stroke main engine, for operational and management level engineer training.",
    courseMapping:
      "Mapped to IMO Model Course 2.07, STCW A-III/1 & A-III/2 and DG Shipping TEAP Part B – ERS course.",
    features: [
      "ECR, bridge and local control; ME engine control system and HCU",
      "Switchboard and PMS: four diesel generators, turbo generator, blackout recovery",
      "Fuel, lube, cooling, starting air, steam, bilge, OWS and steering gear",
      "Indicator cards and engine load diagram with the live running point",
    ],
    telemetryMetrics: [
      { label: "assessed exercises", value: "18" },
      { label: "faults to inject or schedule", value: "80" },
      { label: "mimics, consoles and MOP screens", value: "35+" },
    ],
    consoleModules: [
      "6S80ME-C9.2 Main Engine",
      "ECR, Bridge & Local Control",
      "Switchboard & PMS",
      "4x Diesel & Turbo Gen",
      "Indicator Cards & Load",
      "Bilge, OWS & Steering",
    ],
  },
  {
    id: "advanced-igf",
    anchorId: "advanced-igf-simulator",
    eyebrow: "ADVANCED IGF SIMULATOR · STCW TRAINING",
    heading: "A complete dual-fuel ship on a standard PC.",
    description:
      "An LNG- or LPG-fuelled ship's fuel system, from the bunker manifold to the engines, for STCW advanced training for ships subject to the IGF Code. Every set point is listed with its IGF Code or model course source.",
    courseMapping:
      "Mapped to IMO Model Courses 7.13 & 7.14, STCW Table A-V/3-2 and the IGF Code (MSC.391(95)).",
    features: [
      "Bunker station, hoses, ship–shore link and custody transfer",
      "Inerting, gassing-up and cool-down; tank pressure, PBU, BOG and GCU",
      "Fuel gas supply, GVUs and dual-fuel engines with PMS",
      "ESD-1 / ESD-2, gas detection, ventilation, water curtain and DCP",
    ],
    telemetryMetrics: [
      { label: "ship models, LNG and LPG", value: "3" },
      { label: "faults the instructor can inject", value: "28" },
      { label: "assessed exercises with replay", value: "4" },
    ],
    consoleModules: [
      "Bunker Station & SSL",
      "Inerting & Cool-Down",
      "PBU, BOG & GCU",
      "Fuel Gas Supply & GVUs",
      "Dual-Fuel Engines & PMS",
      "ESD-1/2, Water Curtain & DCP",
    ],
  },
];

export const INSTRUCTOR_CAPABILITIES: InstructorCapability[] = [
  {
    title: "See every station",
    description:
      "Who is logged in, the exercise each trainee is on, and live alarms and actions.",
  },
  {
    title: "Inject faults and set conditions",
    description:
      "On one trainee or the whole class – a failed feeder, a blackout, a gas leak, radio static.",
  },
  {
    title: "Launch and message",
    description:
      "Start exercises and scenarios, and message one trainee or everyone.",
  },
  {
    title: "Debrief from the record",
    description:
      "Action logs, replays and printable reports show what each trainee actually did.",
  },
];

// Preserved as-is per separate brochure download requirement
export const BROCHURES: BrochureItem[] = [
  {
    key: "gmdss",
    title: "GMDSS Simulator Brochure",
    description:
      "Discover our GMDSS practical training simulator, featuring 23 simulated equipment consoles, instructor-led exercises and IMO Model Course 1.25 alignment.",
    buttonLabel: "Download GMDSS Brochure",
    filename: "Elixir-Webs-GMDSS-Simulator-Brochure.pdf",
    href: brochureLinks.gmdss,
    courseTag: "IMO 1.25 · STCW A-IV/2",
  },
  {
    key: "engineRoom",
    title: "Engine Room Simulator Brochure",
    description:
      "Explore our Engine Room Simulator, featuring a complete simulated machinery space, 18 assessed exercises and 80 instructor-controlled faults.",
    buttonLabel: "Download Engine Room Brochure",
    filename: "Elixir-Webs-Engine-Room-Simulator-Brochure.pdf",
    href: brochureLinks.engineRoom,
    courseTag: "IMO 2.07 · STCW A-III/1 & A-III/2",
  },
  {
    key: "advancedIGF",
    title: "Advanced IGF Simulator Brochure",
    description:
      "Learn more about our LNG and LPG dual-fuel training simulator, covering bunkering, fuel systems, emergency shutdown and IGF Code training.",
    buttonLabel: "Download Advanced IGF Brochure",
    filename: "Elixir-Webs-Advanced-IGF-Simulator-Brochure.pdf",
    href: brochureLinks.advancedIGF,
    courseTag: "IMO 7.13 & 7.14 · STCW A-V/3-2",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "No special hardware",
    description:
      "Runs in a browser on standard PCs and laptops. One laptop is enough for a demo.",
  },
  {
    title: "Built on the model courses",
    description:
      "Exercises follow the IMO model course lesson plans and STCW competences.",
  },
  {
    title: "Assessment for audits",
    description:
      "Clear Competent / Not yet competent results, with printable reports.",
  },
  {
    title: "Designed for teaching",
    description:
      "Original graphics, guided tasks and a briefing for every exercise.",
  },
];

export const MARITIME_DISCLAIMER =
  "For training and assessment only. The GMDSS simulator is not for navigation or for sending real distress alerts; simulated data is used for coast stations and satellite services.";
