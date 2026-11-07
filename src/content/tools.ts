/**
 * Released tools and experiments. Classification:
 * released | public-beta | private-alpha | prototype | experimental | archived.
 * "released" is used only where a public release exists. No public tool
 * release, repository, download count or user figure has been verified yet,
 * so the list shows real prototypes and says so plainly.
 */
export type ToolStatus = "released" | "public-beta" | "private-alpha" | "prototype" | "experimental" | "archived";

export interface Tool {
  slug: string;
  name: string;
  purpose: string;
  problemSolved: string;
  role: string;
  stack: string[];
  status: ToolStatus;
  version?: string;
  date?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  documentation?: string;
  license?: string;
  screenshot?: { src: string; alt: string };
  sourceNote: string;
}

export const TOOLS: Tool[] = [
  {
    slug: "perimeter-intruder-alarm-prototype",
    name: "Perimeter intruder alarm (prototype)",
    purpose: "An embedded alarm that reads door and motion inputs and triggers a flashing LED and an audio siren on breach.",
    problemSolved: "A low-cost, immediate deterrent for a simple perimeter.",
    role: "Designed and programmed the firmware logic (per the original portfolio).",
    stack: ["C/C++", "Arduino Nano", "SimulIDE"],
    status: "prototype",
    sourceNote:
      "Original portfolio and the SimulIDE screenshot in public/images/projects. Shown as a simulated prototype; the hardware build is not verified. The owner should confirm which input configuration is described.",
    screenshot: {
      src: "/images/projects/perimeter-alarm-simulation.webp",
      alt: "SimulIDE simulation of an Arduino Nano intruder alarm circuit with its code",
    },
  },
];

export const TOOLS_STATUS_NOTE =
  "No public tool has been released yet, so nothing on this page is labelled Released. Items are shown as the prototypes and experiments they are.";
