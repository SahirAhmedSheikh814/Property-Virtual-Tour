import type { Scene } from "./scenes";

export type StreetSceneKey1 =
  | "street 1"
  | "street 2"
  | "street 3"
  | "foyer"
  | "living"
  | "dining"
  | "kitchen"
  | "drawing"
  | "bedroom 1"
  | "bathroom 1"
  | "bedroom 2"
  | "bathroom 2";

export type SceneCategory = "Exterior" | "Living" | "Private";

export interface SceneMetadata {
  label: string;
  shortLabel: string;
  category: SceneCategory;
  floor: string;
  description: string;
  highlights: string[];
  /** Normalized coordinates (0-100) on the schematic architectural floorplan */
  mapPos: { x: number; y: number };
}

export const streetScenes1: Record<StreetSceneKey1, Scene> = {
  "street 1": {
    image: "/assets/city/panoramas/3-Street View 1.webp",
    thumbnail: "/assets/city/thumbnails/3-Street View 1.webp",
    hotspots: [
      { pitch: -5, yaw: 0, target: "street 2", text: "Street 2" },
      { pitch: -5, yaw: 180, target: "street 3", text: "Street 3" },
      { pitch: -10, yaw: -80, target: "foyer", text: "Entrance" },
    ],
  },
  "street 2": {
    image: "/assets/city/panoramas/4-Street View 2.webp",
    thumbnail: "/assets/city/thumbnails/4-Street View 2.webp",
    hotspots: [
      { pitch: -5, yaw: -180, target: "street 1", text: "Street 1" },
      { pitch: -15, yaw: 70, target: "foyer", text: "Entrance" },
    ],
  },
  "street 3": {
    image: "/assets/city/panoramas/5-Street View 3.webp",
    thumbnail: "/assets/city/thumbnails/5-Street View 3.webp",
    hotspots: [
      { pitch: -5, yaw: 0, target: "street 1", text: "Street 1" },
      { pitch: -10, yaw: -100, target: "foyer", text: "Entrance" },
    ],
  },

  foyer: {
    image: "/assets/city/panoramas/6-foyer.webp",
    thumbnail: "/assets/city/thumbnails/6-foyer.webp",
    hotspots: [
      { pitch: -2, yaw: 180, target: "living", text: "Living Room" },
      { pitch: -5, yaw: 120, target: "street 1", text: "Exit" },
      { pitch: -2, yaw: 30, target: "drawing", text: "Drawing Room" },
    ],
  },

  living: {
    image: "/assets/city/panoramas/7-living.webp",
    thumbnail: "/assets/city/thumbnails/7-living.webp",
    hotspots: [
      { pitch: -3, yaw: -90, target: "foyer", text: "Back to Foyer" },
      { pitch: -5, yaw: 180, target: "dining", text: "Dining" },
    ],
  },

  dining: {
    image: "/assets/city/panoramas/8-dining.webp",
    thumbnail: "/assets/city/thumbnails/8-dining.webp",
    hotspots: [
      { pitch: -3, yaw: 140, target: "living", text: "Back to Living" },
      { pitch: -5, yaw: -20, target: "kitchen", text: "Kitchen" },
    ],
  },

  kitchen: {
    image: "/assets/city/panoramas/9-kitchen.webp",
    thumbnail: "/assets/city/thumbnails/9-kitchen.webp",
    hotspots: [
      { pitch: -3, yaw: -90, target: "dining", text: "Back to Dining" },
    ],
  },

  drawing: {
    image: "/assets/city/panoramas/10-drawing.webp",
    thumbnail: "/assets/city/thumbnails/10-drawing.webp",
    hotspots: [
      { pitch: -3, yaw: 130, target: "foyer", text: "Back to Foyer" },
      { pitch: -3, yaw: 190, target: "bedroom 1", text: "Bedroom 1" },
      { pitch: -3, yaw: 195, target: "bedroom 2", text: "Bedroom 2" },
    ],
  },

  "bedroom 1": {
    image: "/assets/city/panoramas/11-bed.webp",
    thumbnail: "/assets/city/thumbnails/11-bed.webp",
    hotspots: [
      { pitch: -4, yaw: -40, target: "drawing", text: "Back to Drawing" },
      { pitch: -2, yaw: 240, target: "bathroom 1", text: "Bathroom" },
    ],
  },

  "bathroom 1": {
    image: "/assets/city/panoramas/12-bath.webp",
    thumbnail: "/assets/city/thumbnails/12-bath.webp",
    hotspots: [
      { pitch: -3, yaw: -10, target: "bedroom 1", text: "Back to Bedroom" },
    ],
  },

  "bedroom 2": {
    image: "/assets/city/panoramas/13-bed.webp",
    thumbnail: "/assets/city/thumbnails/13-bed.webp",
    hotspots: [
      { pitch: -2, yaw: 170, target: "bathroom 2", text: "Bathroom" },
      { pitch: -4, yaw: 30, target: "drawing", text: "Back to Drawing" },
    ],
  },

  "bathroom 2": {
    image: "/assets/city/panoramas/14-bath.webp",
    thumbnail: "/assets/city/thumbnails/14-bath.webp",
    hotspots: [
      { pitch: -3, yaw: -90, target: "bedroom 2", text: "Back to Bedroom" },
    ],
  },
};

export const streetSceneMeta: Record<StreetSceneKey1, SceneMetadata> = {
  "street 1": {
    label: "Palm Vista Promenade",
    shortLabel: "Street 1",
    category: "Exterior",
    floor: "Exterior Grounds",
    description:
      "Primary boulevard approach lined with landscaped palms, stone paving, and direct access to the main residence foyer.",
    highlights: ["Landscaped Boulevard", "Private Driveway", "Architectural Facade"],
    mapPos: { x: 18, y: 80 },
  },
  "street 2": {
    label: "Al Fursan Boulevard",
    shortLabel: "Street 2",
    category: "Exterior",
    floor: "Exterior Grounds",
    description:
      "Elevated street perspective showcasing contemporary limestone facades and shaded pedestrian walkways.",
    highlights: ["Contemporary Facades", "Shaded Walkways", "Corner Aspect"],
    mapPos: { x: 12, y: 50 },
  },
  "street 3": {
    label: "Skyline Crest Avenue",
    shortLabel: "Street 3",
    category: "Exterior",
    floor: "Exterior Grounds",
    description:
      "Southbound avenue view framing the perimeter greenery and main entrance courtyard.",
    highlights: ["Perimeter Greenery", "Courtyard Approach", "Open Vista"],
    mapPos: { x: 26, y: 90 },
  },
  foyer: {
    label: "Grand Reception Foyer",
    shortLabel: "Foyer",
    category: "Living",
    floor: "Main Level",
    description:
      "Double-height welcoming vestibule with book-matched stone flooring and sightlines into the living and drawing wings.",
    highlights: ["Marble Flooring", "Recessed Cove Lighting", "Dual Wing Access"],
    mapPos: { x: 36, y: 66 },
  },
  living: {
    label: "Main Living Lounge",
    shortLabel: "Living",
    category: "Living",
    floor: "Main Level",
    description:
      "Expansive entertaining lounge bathed in natural daylight with bespoke millwork and seamless flow to formal dining.",
    highlights: ["Floor-to-Ceiling Glazing", "Custom Millwork", "Acoustic Ceiling"],
    mapPos: { x: 24, y: 36 },
  },
  dining: {
    label: "Formal Dining Salon",
    shortLabel: "Dining",
    category: "Living",
    floor: "Main Level",
    description:
      "Curated dining space anchored by sculptural pendant lighting and direct culinary service from the adjacent kitchen.",
    highlights: ["8-Seat Dining", "Sculptural Lighting", "Kitchen Pass-Through"],
    mapPos: { x: 48, y: 24 },
  },
  kitchen: {
    label: "Chef's Culinary Studio",
    shortLabel: "Kitchen",
    category: "Living",
    floor: "Main Level",
    description:
      "Minimalist stone island kitchen equipped with integrated European appliances and concealed pantry cabinetry.",
    highlights: ["Waterfall Stone Island", "Integrated Appliances", "Flush Cabinetry"],
    mapPos: { x: 70, y: 18 },
  },
  drawing: {
    label: "Formal Drawing Room",
    shortLabel: "Drawing",
    category: "Living",
    floor: "Main Level",
    description:
      "Refined salon designed for private receptions, linking the reception foyer to the residence's private bedroom suites.",
    highlights: ["Private Reception", "Warm Oak Accents", "Suite Corridor"],
    mapPos: { x: 56, y: 58 },
  },
  "bedroom 1": {
    label: "Primary Master Suite",
    shortLabel: "Bedroom 1",
    category: "Private",
    floor: "Private Wing",
    description:
      "Serene primary suite featuring upholstered wall paneling, lounge seating, and en-suite spa bathroom.",
    highlights: ["King Suite Layout", "Custom Wardrobes", "En-Suite Spa"],
    mapPos: { x: 76, y: 44 },
  },
  "bathroom 1": {
    label: "Primary En-Suite Spa",
    shortLabel: "Bath 1",
    category: "Private",
    floor: "Private Wing",
    description:
      "Spa-inspired primary bath finished in honed travertine with brushed brass fixtures and frameless glass rain shower.",
    highlights: ["Honed Travertine", "Brushed Brass", "Rain Shower"],
    mapPos: { x: 88, y: 34 },
  },
  "bedroom 2": {
    label: "Guest Suite",
    shortLabel: "Bedroom 2",
    category: "Private",
    floor: "Private Wing",
    description:
      "Generously proportioned second bedroom with warm neutral palette, natural daylight, and dedicated en-suite bath.",
    highlights: ["Ambient Lighting", "Built-In Joinery", "Private Bath"],
    mapPos: { x: 76, y: 78 },
  },
  "bathroom 2": {
    label: "Guest En-Suite Bath",
    shortLabel: "Bath 2",
    category: "Private",
    floor: "Private Wing",
    description:
      "Crisp contemporary bath with floating stone vanity, backlit mirror, and walk-in wet zone.",
    highlights: ["Floating Vanity", "Backlit Mirror", "Walk-In Shower"],
    mapPos: { x: 88, y: 84 },
  },
};

export interface PropertyWingProfile {
  title: string;
  subtitle: string;
  areaSqm: string;
  bedrooms: string;
  bathrooms: string;
  summary: string;
}

export const propertyProfiles: Record<string, PropertyWingProfile> = {
  "1": {
    title: "Palm Vista Street — Signature Residence",
    subtitle: "Riverside Residences • Wing A",
    areaSqm: "250 m²",
    bedrooms: "2 Suites",
    bathrooms: "2 En-Suite",
    summary:
      "Exclusive modern residence surrounded by landscaped promenades, crafted with open-plan living salons and bespoke natural stone finishes.",
  },
  "2": {
    title: "Al Fursan Boulevard — Sky Penthouse",
    subtitle: "Riverside Residences • Wing B",
    areaSqm: "235 m²",
    bedrooms: "2 Suites",
    bathrooms: "2 En-Suite",
    summary:
      "Refined contemporary architecture featuring expansive indoor-outdoor flow, generous ceiling heights, and serene private quarters.",
  },
  "3": {
    title: "Skyline Crest Avenue — Luxury Heights",
    subtitle: "Riverside Residences • Wing C",
    areaSqm: "265 m²",
    bedrooms: "2 Suites",
    bathrooms: "2 En-Suite",
    summary:
      "Elevated corner residence combining panoramic boulevard perspectives with tranquil architectural interiors.",
  },
};
