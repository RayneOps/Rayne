/**
 * Gallery manifest. One record per image in public/images. Every image has
 * its source file in archive/originals, an alt text, a caption that states
 * only what is known, and an association with the record it illustrates.
 * Dates are shown only where verified. See IMAGE_INVENTORY.md.
 */
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Verified date, or undefined. Never invented. */
  date?: string;
  /** The record this image illustrates (project, role, programme, or organisation). */
  associatedWith: { type: "project" | "community" | "experience" | "training" | "profile"; ref: string; href: string };
  /** Identifiable people: true means consent must be confirmed before publishing. */
  containsIdentifiablePeople: boolean;
  consentNote?: string;
  /** Where the image is shown. The gallery is one place; most images appear on their own page too. */
  placements: ("home" | "about" | "work" | "community" | "gallery")[];
  sourceArchive: string;
}

export const GALLERY: GalleryImage[] = [
  {
    id: "derby-car-cad-render",
    src: "/images/projects/derby-car-cad-render.webp",
    alt: "Rendered CAD model of a blue derby car with large tyres, a rear wing and a glass canopy",
    caption: "Derby car assembly modelled in Solid Edge.",
    associatedWith: { type: "project", ref: "derby-car-cad-assembly", href: "/work" },
    containsIdentifiablePeople: false,
    placements: ["work", "gallery"],
    sourceArchive: "archive/originals/derby.JPG",
  },
  {
    id: "perimeter-alarm-simulation",
    src: "/images/projects/perimeter-alarm-simulation.webp",
    alt: "SimulIDE simulation of an Arduino Nano intruder alarm circuit with its code",
    caption: "Perimeter intruder alarm circuit and code, simulated in SimulIDE.",
    associatedWith: { type: "project", ref: "perimeter-intruder-alarm", href: "/work" },
    containsIdentifiablePeople: false,
    placements: ["work", "gallery"],
    sourceArchive: "archive/originals/embeded.png",
  },
  {
    id: "rotary-interact-volunteering",
    src: "/images/community/rotary-interact-volunteering.webp",
    alt: "Volunteers at a Rotary Club community activity",
    caption: "Rotary Club volunteering. Date and location to confirm.",
    associatedWith: { type: "community", ref: "rotary-interact", href: "/community" },
    containsIdentifiablePeople: true,
    consentNote: "Group photograph: confirm consent for identifiable people before publishing beyond the gallery.",
    placements: ["community", "gallery"],
    sourceArchive: "archive/originals/interact.jpeg",
  },
  {
    id: "rotary-club-service",
    src: "/images/community/rotary-club-service.webp",
    alt: "Rotary club service activity",
    caption: "Rotary club service activity. Date and location to confirm.",
    associatedWith: { type: "community", ref: "rotary-interact", href: "/community" },
    containsIdentifiablePeople: true,
    consentNote: "Confirm consent for identifiable people before publishing beyond the gallery.",
    placements: ["community", "gallery"],
    sourceArchive: "archive/originals/rotary.jpeg",
  },
  {
    id: "nigerian-red-cross-activity",
    src: "/images/community/nigerian-red-cross-activity.webp",
    alt: "Nigerian Red Cross Society activity",
    caption: "Nigerian Red Cross Society activity. Date and role to confirm.",
    associatedWith: { type: "community", ref: "nrcs", href: "/community#nrcs" },
    containsIdentifiablePeople: true,
    consentNote: "Confirm consent for identifiable people before publishing beyond the gallery.",
    placements: ["community", "gallery"],
    sourceArchive: "archive/originals/red.jpg",
  },
  {
    id: "warif-men-as-allies",
    src: "/images/community/warif-men-as-allies.webp",
    alt: "WARIF Men as Allies community session",
    caption: "WARIF Men as Allies community session. Date to confirm.",
    associatedWith: { type: "community", ref: "warif-men-as-allies", href: "/community" },
    containsIdentifiablePeople: true,
    consentNote: "Confirm consent for identifiable people before publishing beyond the gallery.",
    placements: ["community", "gallery"],
    sourceArchive: "archive/originals/warif.JPG",
  },
];
