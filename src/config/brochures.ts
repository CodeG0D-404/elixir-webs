/**
 * Central configuration for Maritime Simulation PDF brochure downloads.
 * Replace the three paths below when uploading the final PDFs to public/brochures/.
 */
export const brochureLinks = {
  gmdss: "/brochures/gmdss-simulator.pdf",
  engineRoom: "/brochures/engine-room-simulator.pdf",
  advancedIGF: "/brochures/advanced-igf-simulator.pdf",
} as const;

export type BrochureKey = keyof typeof brochureLinks;
