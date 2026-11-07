/**
 * Technology stack. Every item is labelled by the strength of its evidence:
 * - hands-on: found in the owner's repositories, or backed by a certificate in the portfolio.
 * - owner-confirmed: the owner has confirmed working with it; no repository or certificate evidence has been located.
 * - owner-reported: stated by the owner; neither repository evidence nor confirmation of use has been given.
 *
 * No proficiency percentages or expert labels are used. Frameworks the owner
 * has not used hands-on (LangChain, LangGraph, MCP, Docker, ROS) are excluded.
 */
export type EvidenceLevel = "hands-on" | "owner-confirmed" | "owner-reported";

export interface StackItem {
  name: string;
  evidence: EvidenceLevel;
  /** Where the evidence is: a project, a certificate, or "owner-reported". */
  where: string;
}

export interface StackCategory {
  id: string;
  heading: string;
  items: StackItem[];
}

export const STACK: StackCategory[] = [
  {
    id: "languages",
    heading: "Programming and web languages",
    items: [
      { name: "Python", evidence: "hands-on", where: "OpenOrbit, ForgeMind" },
      { name: "TypeScript", evidence: "hands-on", where: "This site, RayneOps-Web, VenturePilot" },
      { name: "JavaScript", evidence: "hands-on", where: "Web interfaces across the RayneOps projects" },
      { name: "C", evidence: "hands-on", where: "ForgeMind firmware compilation; Arduino firmware" },
      { name: "C++", evidence: "hands-on", where: "Arduino firmware for the perimeter alarm prototype" },
      { name: "HTML5", evidence: "hands-on", where: "This site and the original portfolio" },
      { name: "CSS3", evidence: "hands-on", where: "This site and the original portfolio" },
      { name: "SQL", evidence: "hands-on", where: "OpenOrbit database migrations" },
    ],
  },
  {
    id: "frontend-backend",
    heading: "Frontend and backend engineering",
    items: [
      { name: "React", evidence: "hands-on", where: "RayneOps-Web, VenturePilot frontend" },
      { name: "Next.js", evidence: "hands-on", where: "This site, RayneOps-Web, VenturePilot" },
      { name: "Tailwind CSS", evidence: "hands-on", where: "This site and RayneOps-Web" },
      { name: "Responsive interfaces", evidence: "hands-on", where: "Checked at 375, 768 and 1440 px on this site" },
      { name: "FastAPI", evidence: "hands-on", where: "VenturePilot API, ForgeMind API" },
      { name: "Node.js", evidence: "hands-on", where: "Build and tooling for the Next.js projects" },
      { name: "REST APIs", evidence: "hands-on", where: "ForgeMind and VenturePilot backends; the contact API here" },
    ],
  },
  {
    id: "ai",
    heading: "AI, agents and automation",
    items: [
      { name: "LLM APIs", evidence: "hands-on", where: "OpenAI, Gemini and Anthropic integrations in the projects" },
      { name: "Agent orchestration", evidence: "hands-on", where: "VenturePilot's specialist agent team" },
      { name: "Structured outputs", evidence: "hands-on", where: "Pydantic validation of model output in OpenOrbit" },
      { name: "AI workflow automation", evidence: "hands-on", where: "OpenOrbit discovery and extraction pipeline" },
      { name: "Ollama and local models", evidence: "owner-reported", where: "Owner-reported; limited repository mention" },
    ],
  },
  {
    id: "ai-tools",
    heading: "AI development and automation tools",
    items: [
      { name: "OpenAI API", evidence: "hands-on", where: "ForgeMind and other RayneOps projects" },
      { name: "Anthropic API", evidence: "hands-on", where: "Owner-confirmed hands-on integration" },
      { name: "Gemini API", evidence: "hands-on", where: "OpenOrbit classification and extraction" },
      { name: "Browser automation", evidence: "hands-on", where: "Playwright scripts for end-to-end and accessibility testing" },
    ],
  },
  {
    id: "data",
    heading: "Databases",
    items: [
      { name: "PostgreSQL", evidence: "hands-on", where: "VenturePilot and OpenOrbit schemas" },
      { name: "Supabase", evidence: "hands-on", where: "OpenOrbit and RayneOps-Web" },
      { name: "SQLite", evidence: "hands-on", where: "ForgeMind development database" },
    ],
  },
  {
    id: "version-control",
    heading: "Version control and delivery",
    items: [
      { name: "Git", evidence: "owner-reported", where: "Owner-reported; repository history not yet checked" },
      { name: "GitHub", evidence: "owner-reported", where: "Owner profile: github.com/usmanme1703" },
      { name: "Vercel", evidence: "hands-on", where: "Deployment configuration in RayneOps projects" },
      { name: "Railway", evidence: "hands-on", where: "Deployment configuration in a RayneOps project" },
      { name: "Linux VPS hosting", evidence: "owner-reported", where: "Owner-reported" },
      { name: "Environment configuration", evidence: "hands-on", where: ".env examples and deployment settings across projects" },
    ],
  },
  {
    id: "security",
    heading: "Cybersecurity and security tooling",
    items: [
      { name: "Wazuh", evidence: "owner-confirmed", where: "Owner confirmed hands-on work; no repository evidence located" },
      { name: "OPNsense", evidence: "owner-confirmed", where: "Owner confirmed hands-on work; no repository evidence located" },
      { name: "WireGuard", evidence: "owner-confirmed", where: "Owner confirmed hands-on work; no repository evidence located" },
      { name: "Greenbone / OpenVAS", evidence: "owner-confirmed", where: "Owner confirmed hands-on work; no repository evidence located" },
      { name: "Security-platform development", evidence: "owner-reported", where: "NovrSOC work at Cybernovr (confidential; described only at a high level)" },
    ],
  },
  {
    id: "cad",
    heading: "CAD and mechanical design",
    items: [
      { name: "Siemens Solid Edge", evidence: "hands-on", where: "Derby car assembly; design internship at Jovid; training" },
      { name: "CAD modelling", evidence: "hands-on", where: "Derby car assembly and mechanical drafting" },
      { name: "Parametric geometry (build123d)", evidence: "hands-on", where: "ForgeMind mechanical CAD experiments" },
    ],
  },
  {
    id: "embedded",
    heading: "Embedded systems, electronics and robotics",
    items: [
      { name: "Embedded C/C++", evidence: "hands-on", where: "Perimeter alarm firmware; ForgeMind firmware" },
      { name: "Electronics analysis", evidence: "hands-on", where: "ForgeMind electronics reference tests" },
      { name: "Mechatronics", evidence: "hands-on", where: "Study programme and the perimeter alarm prototype" },
      { name: "Robotics fundamentals", evidence: "hands-on", where: "University of Leeds certificate, How to Get Into Robotics" },
    ],
  },
  {
    id: "simulation",
    heading: "Engineering simulation and developer tools",
    items: [
      { name: "SciPy and NumPy", evidence: "hands-on", where: "ForgeMind control-systems analysis" },
      { name: "SymPy", evidence: "hands-on", where: "ForgeMind symbolic calculations" },
      { name: "SimulIDE", evidence: "hands-on", where: "Perimeter alarm circuit simulation" },
      { name: "MATLAB", evidence: "hands-on", where: "MATLAB Onramp certificate (MathWorks)" },
      { name: "Testing: Vitest, Playwright, ESLint, TypeScript checks", evidence: "hands-on", where: "Test and lint setup in this site and RayneOps projects" },
      { name: "Accessibility and responsive testing", evidence: "hands-on", where: "axe checks and viewport tests in this site's e2e suite" },
    ],
  },
];

/** Hardware & Autonomous Systems. Aeryn Systems is provisional and software-first. */
export const HARDWARE_AND_AUTONOMY = {
  intro:
    "My engineering interests cover mechatronics, CAD, embedded systems, robotics, aerial autonomy and engineering simulation.",
  aeryn: {
    name: "Aeryn Systems (provisional)",
    stage: "Exploration and software-first development",
    description:
      "A provisional product identity within the RayneOps portfolio, focused on future aerial robotics and autonomous-systems research. No physical drones, flight-tested vehicles or deployed aerial systems exist yet.",
  },
} as const;
