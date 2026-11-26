import { brochureLinks, type BrochureKey } from "@/config/brochures";

export interface SimulatorStat {
  value: string;
  label: string;
  detail: string;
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
  stations: string;
  features: string[];
  telemetryMetrics: { label: string; value: string }[];
  consoleModules: string[];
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
    label: "Simulators",
    detail: "GMDSS, Engine Room & Advanced IGF",
  },
  {
    value: "1 + 20",
    label: "Stations per Class",
    detail: "Instructor-led networked classroom",
  },
  {
    value: "0",
    label: "Special Hardware",
    detail: "Runs on standard PCs and laptops",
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
    stations: "1 Instructor + 12 Trainees",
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
      "A large container vessel's machinery space built around a 6S80ME-C9.2 electronically controlled two-stroke main engine.",
    courseMapping: "IMO Model Course 2.07 · STCW A-III/1 & A-III/2",
    imoCourse: "2.07",
    stcwCode: "A-III/1, A-III/2",
    stations: "1 Instructor + 20 Trainees",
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
      "LNG and LPG bunkering, fuel tank, fuel gas supply and dual-fuel engines, with emergency shutdown systems.",
    courseMapping: "IMO Model Courses 7.13 & 7.14 · STCW A-V/3-2",
    imoCourse: "7.13, 7.14",
    stcwCode: "A-V/3-2",
    stations: "1 Instructor + 20 Trainees",
    stationsCompact: "1 + 20",
    highlights: "LNG/LPG bunkering, ESD, 28 faults",
    badgeCode: "SIM_03 // IGF",
  },
];

export const SIMULATOR_DETAILS: SimulatorDetail[] = [
  {
    id: "gmdss",
    anchorId: "gmdss-simulator",
    eyebrow: "GMDSS · IMO MODEL COURSE 1.25",
    heading: "GMDSS Practical Training Station.",
    description:
      "Trainees practise distress alerting, maritime safety information, beacons and routine traffic on consoles modelled on real bridge equipment.",
    courseMapping: "IMO Model Course 1.25 · STCW A-IV/2",
    stations: "1 Instructor + 12 Trainees",
    features: [
      "23 simulated equipment consoles.",
      "VHF, MF/HF DSC, Inmarsat-C and Iridium distress alerts and relays.",
      "NAVTEX, SafetyNET and HF MSI reception.",
      "406 MHz EPIRB, radar SART and AIS-SART.",
      "Voice, DSC, e-mail and telex, LRIT, SSAS and radio logbook.",
      "Instructor-controlled radio conditions and equipment faults.",
      "Live action logs and trainee assessment.",
    ],
    telemetryMetrics: [
      { label: "Consoles", value: "23 Units" },
      { label: "Class Size", value: "1 + 12" },
      { label: "Compliance", value: "STCW A-IV/2" },
    ],
    consoleModules: [
      "VHF DSC Ch.70",
      "MF/HF 2187.5 kHz",
      "Inmarsat-C / Iridium",
      "NAVTEX & SafetyNET",
      "406 MHz EPIRB / SART",
      "Radio Logbook & SSAS",
    ],
  },
  {
    id: "engine-room",
    anchorId: "engine-room-simulator",
    eyebrow: "ENGINE ROOM · IMO MODEL COURSE 2.07",
    heading: "A Complete Engine Room on a Standard PC.",
    description:
      "A live machinery-space simulation built around a 6S80ME-C9.2 electronically controlled two-stroke main engine.",
    courseMapping: "IMO Model Course 2.07 · STCW A-III/1 & A-III/2",
    stations: "1 Instructor + 20 Trainees",
    features: [
      "18 assessed exercises.",
      "80 instructor-injectable or scheduled faults.",
      "35+ system mimics, consoles and MOP screens.",
      "ECR, bridge and local control.",
      "Main switchboard and PMS with four diesel generators.",
      "Blackout and recovery scenarios.",
      "Fuel, lubrication, cooling, starting air and steam systems.",
      "Bilge, OWS and steering gear.",
      "Indicator cards and engine load diagram.",
      "Mapped to IMO Model Course 2.07 and STCW A-III/1 & A-III/2.",
    ],
    telemetryMetrics: [
      { label: "Exercises", value: "18 Assessed" },
      { label: "Fault Bank", value: "80 Faults" },
      { label: "Mimic Screens", value: "35+ Live" },
    ],
    consoleModules: [
      "6S80ME-C9.2 Main Engine",
      "Main Switchboard & PMS",
      "4x Diesel Generators",
      "MOP & ECR Consoles",
      "Blackout & Recovery",
      "Bilge, OWS & Steering",
    ],
  },
  {
    id: "advanced-igf",
    anchorId: "advanced-igf-simulator",
    eyebrow: "ADVANCED IGF · IMO MODEL COURSES 7.13 & 7.14",
    heading: "A Complete Dual-Fuel Ship on a Standard PC.",
    description:
      "An LNG- or LPG-fuelled ship's fuel system, from the bunker manifold to the engines, for advanced STCW training under the IGF Code.",
    courseMapping: "IMO Model Courses 7.13 & 7.14 · STCW A-V/3-2 · IGF Code MSC.391(95)",
    stations: "1 Instructor + 20 Trainees",
    features: [
      "Three ship models covering LNG and LPG configurations.",
      "28 instructor-injectable faults.",
      "Four assessed exercises with replay.",
      "Bunker station, hoses and ship-shore link.",
      "Inerting, gassing-up and cool-down.",
      "Fuel tank, PRVs, PBU and BOG.",
      "Fuel gas supply and GVUs.",
      "Dual-fuel engines and PMS.",
      "ESD-1 / ESD-2.",
      "Gas detection, ventilation and emergency systems.",
      "Mapped to IMO Model Courses 7.13 & 7.14, STCW A-V/3-2 and IGF Code MSC.391(95).",
    ],
    telemetryMetrics: [
      { label: "Ship Models", value: "3 LNG / LPG" },
      { label: "Fault Bank", value: "28 Faults" },
      { label: "ESD Logic", value: "ESD-1 / ESD-2" },
    ],
    consoleModules: [
      "Bunker Manifold & SSL",
      "Inerting & Cool-Down",
      "PRVs, PBU & BOG",
      "FGSS & GVUs",
      "Dual-Fuel Engines & PMS",
      "Gas Detection & ESD",
    ],
  },
];

export const INSTRUCTOR_CAPABILITIES: string[] = [
  "Monitor every trainee station.",
  "See live activities, alarms and actions.",
  "Inject faults and set conditions.",
  "Launch exercises and scenarios.",
  "Send messages to individual trainees or the entire class.",
  "Review action logs, replays and printable assessment reports.",
];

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
    title: "No special hardware required.",
    description:
      "Deploy across existing computer labs without proprietary panels, custom racks, or dedicated hardware maintenance.",
  },
  {
    title: "Runs on standard PCs and laptops.",
    description:
      "Lightweight, responsive simulation architecture engineered to run smoothly on everyday classroom workstations.",
  },
  {
    title: "Instructor-controlled training environment.",
    description:
      "Centralized classroom command lets faculty launch scenarios, inject faults, and monitor every station in real time.",
  },
  {
    title: "IMO model course-aligned exercises.",
    description:
      "Every scenario maps directly to IMO Model Courses 1.25, 2.07, 7.13, and 7.14 and STCW competency tables.",
  },
  {
    title: "Assessment-ready results and reports.",
    description:
      "Automatic action logs, scenario replays, and printable evaluation reports ready for internal audits and inspections.",
  },
  {
    title: "Original graphics and teaching-focused simulation environments.",
    description:
      "Clean, purpose-built mimic screens and bridge consoles designed for clarity during live instruction and assessment.",
  },
];
