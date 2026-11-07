import type { ProjectCaseStudy } from "./types";

/**
 * Case studies. Only facts present in the owner's portfolio or in the
 * referenced project documentation are stated. Fields marked in
 * `sourceNote` are summaries of project READMEs and must be re-checked
 * before launch (PRELAUNCH_AUDIT.md). Planned features are labelled as such.
 */
export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "venturepilot",
    title: "VenturePilot",
    summary:
      "An AI-native business operating system: a coordinated team of specialist AI agents with persistent memory, durable background execution and a founder approval step.",
    categories: ["Agentic AI", "Entrepreneurship", "Software Engineering"],
    status: "private-alpha",
    team: "RayneOps",
    problem:
      "Founders often need strategy, research, product, engineering, finance and operations support at the same time, and most AI tools answer one question at a time without memory or accountability.",
    motivation:
      "Build a multi-agent workforce that keeps context across tasks, runs work durably in the background, and never takes a consequential action without the founder's approval.",
    technicalApproach: [
      "Twelve specialist agents (for example Chief of Staff, Market Researcher, Software Engineer and Finance Analyst) coordinated across shared company context.",
      "Tasks execute in PostgreSQL-backed background workers, so work continues after the browser is closed.",
      "An approval engine requires founder sign-off before consequential agent actions.",
      "Multi-tenant isolation with row-level security and audit logs.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "PostgreSQL", "Supabase", "LangGraph", "LiveKit"],
    verifiedImplementation: [
      "Architecture (frontend, API, worker, voice agent, migrations) is documented in the project README.",
      "Status is private alpha as recorded in the RayneOps product catalogue.",
    ],
    results: [],
    lessons: [
      "Approval gates are a product feature, not only a safety measure: they make agent work inspectable.",
      "Durable execution matters more than model choice once tasks run longer than a browser session.",
    ],
    media: [],
    links: [],
    sourceNote:
      "Summarised from VenturePilot/README.md in the RayneOps workspace and the RayneOps-Web product catalogue (status: private-alpha). Individual contribution not yet confirmed.",
    ownerReview: true,
    featured: true,
    year: "2026",
  },
  {
    slug: "openorbit",
    title: "OpenOrbit",
    summary:
      "An opportunity intelligence platform that discovers scholarships, fellowships, grants, hackathons and accelerators, validates them and matches them to a person's profile.",
    categories: ["Agentic AI", "Automation", "Software Engineering"],
    status: "in-development",
    team: "RayneOps",
    problem:
      "Opportunities are scattered across thousands of sites, and most people miss deadlines or entries that fit them well.",
    motivation:
      "Turn the search for opportunities into a structured, validated feed matched to each user's goals, so time goes into applying rather than searching.",
    technicalApproach: [
      "Discovery pipeline: scheduled crawlers and search discovery feed cleaned pages into an extraction step.",
      "Language-model classification and extraction, followed by deterministic schema and business validation.",
      "Deduplication across URLs, application links and fuzzy fingerprints before storage.",
      "A deterministic matching engine connects validated opportunities to user profiles and projects.",
    ],
    stack: ["Python", "Scrapy", "Playwright", "Gemini", "Pydantic", "Supabase", "Next.js"],
    verifiedImplementation: [
      "Pipeline design and repository layout are documented in the project README.",
      "Status is in development as recorded in the RayneOps product catalogue. Notification and dashboard features are not yet launched.",
    ],
    results: [],
    lessons: [
      "Validation after a language model's output is what makes an automated feed trustworthy.",
    ],
    media: [],
    links: [],
    sourceNote:
      "Summarised from OpenOrbit/README.md in the RayneOps workspace; status from RayneOps-Web product catalogue (in-development). Individual contribution not yet confirmed.",
    ownerReview: true,
    featured: true,
    year: "2026",
  },
  {
    slug: "forgemind",
    title: "ForgeMind",
    summary:
      "An AI-native engineering workstation that runs real engineering tools for control systems, firmware and electronics, rather than producing fabricated results.",
    categories: ["Mechatronics", "Robotics", "Agentic AI", "Software Engineering"],
    status: "private-alpha",
    team: "RayneOps",
    problem:
      "Engineers move between simulation, firmware, circuit and CAD tools, and AI assistants often describe results they never computed.",
    motivation:
      "Move from an engineering objective to testable artefacts, with every result produced by a real tool and checked against reference tests.",
    technicalApproach: [
      "A FastAPI backend and a Next.js frontend connect engineering domains to real computation.",
      "Control systems use transfer functions, PID, step response, Bode and stability analysis.",
      "Firmware compiles C and C++ with GCC and reports diagnostics.",
      "Electronics covers analytical circuit calculations; mechanical CAD uses a parametric geometry kernel.",
    ],
    stack: ["Python", "FastAPI", "SciPy", "NumPy", "SymPy", "GCC", "build123d", "Next.js", "TypeScript", "Tailwind CSS"],
    verifiedImplementation: [
      "Control systems: working. Reference tests reported as 7/7 passing (for example, a first-order system settles in 3.9 s, and a critically damped system shows 0% overshoot).",
      "Firmware: working. Reference tests reported as 7/7 passing (valid C compiles, invalid C reports the right error count).",
      "Electronics: partial. Reference tests reported as 7/7 passing for voltage divider, RC cut-off and power budget calculations.",
      "Mechanical CAD: experimental. Box and cylinder geometry validated; enclosure export still has an API mismatch.",
      "Mobile robotics, robotic arms, simulation, mechatronics, aerial robotics and manufacturing are planned, not implemented.",
    ],
    results: [
      "Reference test suites reported in the project README as passing for control systems, firmware and electronics.",
    ],
    lessons: [
      "Reference tests with known answers are the fastest way to stop an AI engineering tool from producing confident nonsense.",
      "Labelling each domain as working, partial, experimental or planned keeps claims honest.",
    ],
    media: [],
    links: [],
    sourceNote:
      "Summarised from ForgeMind/README.md (domain status table and reference test results) and the RayneOps-Web product catalogue (private-alpha). Test results are as reported by the README, not independently re-run for this site.",
    ownerReview: true,
    featured: true,
    year: "2026",
  },
  {
    slug: "rayneops-website",
    title: "RayneOps corporate website",
    summary:
      "The public website for RayneOps, an independent technology company with a portfolio of intelligent products, built with Next.js, React and Tailwind CSS.",
    categories: ["Software Engineering", "Entrepreneurship"],
    status: "owner-to-confirm",
    team: "RayneOps",
    problem:
      "A company with several products needs one place to present them honestly, including their real maturity.",
    motivation:
      "Present each product by its real status, with a brand system that works across the whole portfolio.",
    technicalApproach: [
      "Next.js App Router with TypeScript, semantic design tokens and a light-first theme with dark sections.",
      "Product catalogue with an enforced status vocabulary (Planned, In Development, Private Alpha, Beta, Live and others).",
      "Accessibility audit records state an axe scan with zero WCAG 2 A/AA violations on audited pages (per BRAND_GUIDELINES.md).",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Zod", "Supabase", "Vitest", "Playwright"],
    verifiedImplementation: [
      "Brand specification, status vocabulary and product catalogue are present in the RayneOps repository.",
    ],
    results: [],
    lessons: [
      "A status vocabulary stops a portfolio from overstating maturity.",
    ],
    media: [],
    links: [],
    sourceNote:
      "Summarised from RayneOps-Web (BRAND_GUIDELINES.md, package.json, src/lib/data/status.ts). Launch status and the owner's exact role not confirmed.",
    ownerReview: true,
    featured: false,
    year: "2026",
  },
  {
    slug: "derby-car-cad-assembly",
    title: "Derby car CAD assembly",
    summary:
      "A complete mechanical assembly of a derby car, modelled in Solid Edge, with precise component mating, aerodynamic structure and manufacturing drawings.",
    categories: ["CAD", "Mechatronics"],
    status: "completed",
    team: "Modelled by the owner in Solid Edge (per the original portfolio)",
    role: "CAD modelling, component mating and mechanical drafting.",
    problem:
      "A derby car needs a light, stable and aerodynamic structure that can be manufactured from drawings rather than sketches.",
    motivation:
      "Practise a full design workflow from assembly to drafting, so that a concept can be made physical.",
    technicalApproach: [
      "Assembly modelling in Solid Edge with attention to component mating.",
      "Aerodynamic structural design of the body and chassis.",
      "Standard manufacturing blueprints drafted from the model.",
    ],
    stack: ["Solid Edge", "Mechanical drafting"],
    verifiedImplementation: [
      "The rendered assembly and its drafting workflow, as described in the original portfolio.",
    ],
    results: [],
    lessons: [
      "A CAD assembly is only as good as its mating constraints; they reveal design errors early.",
    ],
    media: [{ src: "/images/projects/derby-car-cad-render.webp", alt: "Render of a blue derby car assembly with four large tyres, a rear wing and a glass canopy, modelled in CAD" }],
    links: [],
    sourceNote: "From the original portfolio's Engineering Bay section. Academic or competition context not yet confirmed.",
    ownerReview: true,
    featured: true,
  },
  {
    slug: "perimeter-intruder-alarm",
    title: "Perimeter intruder alarm",
    summary:
      "An embedded security system on an Arduino Nano that polls door and motion inputs at high speed and triggers a flashing LED and an audio siren on breach.",
    categories: ["Mechatronics", "Robotics", "Cybersecurity"],
    status: "completed",
    team: "Built by the owner (per the original portfolio)",
    role: "Embedded firmware design, input logic and output control.",
    problem:
      "A simple perimeter needs a reliable, low-cost way to detect a breach and deter an intruder immediately.",
    motivation:
      "Apply embedded programming to a real security task, with clear inputs, logic and outputs.",
    technicalApproach: [
      "Arduino Nano as the controller, with inputs configured as pull-up digital inputs.",
      "A continuous polling loop checks the sensor states on every cycle.",
      "On breach, the logic drives a flashing LED and an audio siren together; it returns to idle when the inputs are clear.",
    ],
    stack: ["C/C++", "Arduino Nano", "Embedded I/O", "SimulIDE"],
    verifiedImplementation: [
      "Firmware logic as shown in the simulation screenshot: pin setup with pull-ups, a breach condition on door or motion input, and LED and buzzer outputs driven together.",
      "The original portfolio describes a push-button tripwire input; the screenshot shows door and motion inputs. The owner should confirm which build is described.",
    ],
    results: [],
    lessons: [
      "Polling loops are simple but need clear idle states so the alarm resets cleanly.",
    ],
    media: [{ src: "/images/projects/perimeter-alarm-simulation.webp", alt: "Screenshot of a SimulIDE circuit simulation: an Arduino Nano wired to a door switch, a motion switch, an LED and a buzzer, with the matching C code shown beside it" }],
    links: [],
    sourceNote: "From the original portfolio (Engineering Bay) and the simulation screenshot embeded.png. Input description differs between the two; flagged for owner review.",
    ownerReview: true,
    featured: true,
  },
];

export function getProject(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
