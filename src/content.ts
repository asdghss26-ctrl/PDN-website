import type { V3 } from "./three/kit";

/* ------------------------------------------------------------------ */
/*  Company details: PDN Elevators & Engineering Services              */
/* ------------------------------------------------------------------ */

export const COMPANY = {
  name: "PDN Elevators",
  fullName: "PDN Elevators & Engineering Services",
  proprietor: "Prabhu Selvam",
  location: "Chennai, Tamil Nadu, India",
  city: "Chennai",
  pincode: "600071",
  email: "pdnelevators@gmail.com",
  phone: "+91 90871 15262",
  pricing: "Quotation on request",
  maintenanceStates: "Tamil Nadu, Kerala, Karnataka and Andhra Pradesh",
};

export const NAV = [
  { href: "#/", path: "/" as const, label: "Assembly" },
  { href: "#/planner", path: "/planner" as const, label: "Lift options" },
  { href: "#/products", path: "/products" as const, label: "Products" },
  { href: "#/process", path: "/process" as const, label: "Services" },
  { href: "#/about", path: "/about" as const, label: "About" },
  { href: "#/contact", path: "/contact" as const, label: "Contact" },
];

/* ------------------------------------------------------------------ */
/*  The 3D scroll build: main parts of a lift                          */
/* ------------------------------------------------------------------ */

export interface Callout {
  label: string;
  /** Part of the 3D model the line points at, and where on that part. */
  part: string;
  at: V3;
  /** Where the label sits, in pixels from that point. */
  dx: number;
  dy: number;
  /** Also shown on small screens. */
  small?: boolean;
  /** Scroll time to appear at. Normally a label appears as soon as its part is in place. */
  when?: number;
}

export interface Step {
  name: string;
  title: string;
  text: string;
  callouts: Callout[];
}

export const HERO = {
  title: "Passenger and goods lifts, made in Chennai.",
  text: "PDN Elevators manufactures passenger and goods lifts, installs new lifts and maintains and modernises existing ones. Scroll to see how the main parts of a lift fit together.",
  /** Used instead when the device cannot show 3D. */
  still:
    "PDN Elevators manufactures passenger and goods lifts in Chennai for homes, hospitals, offices, hotels and factories. New installations, maintenance and modernisation are available on request.",
};

export const COLOUR_KEY = [
  { tone: "bg-turn", text: "Yellow turns" },
  { tone: "bg-drive", text: "Green drives" },
  { tone: "bg-stop", text: "Red stops" },
];

export const STEPS: Step[] = [
  {
    name: "Rails",
    title: "Plumb lines and rails",
    text: "Guide rails run the height of the shaft and keep the car on its path. Plumb lines set their position before the brackets are fixed.",
    callouts: [
      { label: "Guide rail", part: "railR0", at: [-0.08, 1.05, 0], dx: 120, dy: -60, small: true },
      { label: "Rail bracket", part: "brackets", at: [-0.87, 1.35, 0.08], dx: -96, dy: -56 },
      { label: "Plumb line", part: "plumbL", at: [0, -9.95, 0], dx: -110, dy: 34, small: true },
    ],
  },
  {
    name: "Machine",
    title: "Lift machine",
    text: "The drive sits at the top of the shaft on its support beams. PDN offers hydraulic and AC traction systems, including gearless, with some geared models. Options vary by model.",
    callouts: [
      { label: "Drive unit", part: "motor", at: [0.2, 0.08, 0.16], dx: 96, dy: -120, small: true },
      { label: "Sheave", part: "sheave", at: [0.02, -0.06, 0.262], dx: -190, dy: 150, small: true },
      { label: "Controller", part: "controller", at: [-0.2, 0.18, 0.14], dx: -92, dy: -70 },
    ],
  },
  {
    name: "Counterweight",
    title: "Counterweight and ropes",
    text: "The counterweight balances the car, with ropes running over the sheave between the two. Arrangements vary by model.",
    callouts: [
      { label: "Counterweight blocks", part: "block8", at: [-0.36, 0, 0.07], dx: -150, dy: 70, small: true },
      {
        label: "Wire ropes",
        part: "sheave",
        at: [0.0, -0.12, 0.262],
        dx: 150,
        dy: 150,
        small: true,
        when: 3.24,
      },
    ],
  },
  {
    name: "Frame",
    title: "Car frame",
    text: "The car sits inside a steel frame. The platform and crosshead carry the cabin within the shaft.",
    callouts: [
      { label: "Crosshead beam", part: "crosshead", at: [-0.45, 0, 0.1], dx: -96, dy: -64, small: true },
      { label: "Roller guides", part: "crosshead", at: [0.8, 0.17, 0.06], dx: 110, dy: -50 },
    ],
  },
  {
    name: "Cabin",
    title: "Cabin and controls",
    text: "The car platform, panels and operating controls are fitted inside the frame. Materials include glass, stainless steel and mild steel; finishes include hairline stainless steel, wood-finish doors and powder-coated panels. Options vary by model.",
    callouts: [
      {
        label: "Operating panel",
        part: "wallL",
        at: [0.045, 0.62, 0.43],
        dx: -120,
        dy: -110,
        small: true,
      },
      { label: "Glass panel", part: "wallR", at: [0.01, 0.45, -0.1], dx: 128, dy: -40 },
      { label: "Car platform", part: "platform", at: [0.2, 0.06, 0.55], dx: -170, dy: 96, small: true },
    ],
  },
  {
    name: "Doors",
    title: "Car and landing doors",
    text: "Doors are fitted at the car and each landing. Manual and automatic options are available, including centre-opening and telescopic doors. Options vary by model.",
    callouts: [
      { label: "Door operator", part: "operator", at: [-0.7, 0.02, 0.02], dx: -118, dy: 62, small: true },
      { label: "Landing door", part: "landingDoor0R", at: [0.12, -0.6, 0.02], dx: 190, dy: 90 },
      { label: "Hall call station", part: "entrance0", at: [0.507, -0.09, 0.05], dx: 150, dy: -34 },
    ],
  },
  {
    name: "Power",
    title: "Power and finishes",
    text: "The travelling cable feeds the car and the landing indicators come on. Pick an example cabin finish below. Options vary by model.",
    callouts: [],
  },
  {
    name: "Ride",
    title: "Take it for a ride",
    text: "Send the car between Ground, 1 and 2 to see how it moves in the shaft.",
    callouts: [
      { label: "Counterweight", part: "cwtFrame", at: [0.4, 0, -0.06], dx: 110, dy: -34, small: true },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Products by use                                                    */
/* ------------------------------------------------------------------ */

export type UseId =
  | "homes"
  | "passenger"
  | "commercial"
  | "hospitals"
  | "panoramic"
  | "industrial"
  | "combined"
  | "dumbwaiters"
  | "platforms";

export interface LiftUse {
  id: UseId;
  name: string;
  summary: string;
  /** Which illustrative shaft layout the drawings show. Not a product dimension. */
  layout: "side" | "back";
  wide: boolean;
}

export const LIFT_USES: LiftUse[] = [
  {
    id: "homes",
    name: "Homes and villas",
    summary:
      "Single-phase, hydraulic, automatic, glass and outdoor lifts. Some models need no separate machine room.",
    layout: "side",
    wide: false,
  },
  {
    id: "passenger",
    name: "Passenger transport",
    summary:
      "Stainless steel, hydraulic, automatic, traction and machine-room-less (MRL) passenger lifts.",
    layout: "back",
    wide: false,
  },
  {
    id: "commercial",
    name: "Hotels, offices and retail",
    summary:
      "Passenger lifts for hotels, offices, malls and showrooms, including glass and stainless steel options.",
    layout: "back",
    wide: true,
  },
  {
    id: "hospitals",
    name: "Hospitals",
    summary: "Hospital passenger lifts.",
    layout: "side",
    wide: true,
  },
  {
    id: "panoramic",
    name: "Panoramic",
    summary: "Glass capsule and hydraulic capsule passenger lifts.",
    layout: "back",
    wide: false,
  },
  {
    id: "industrial",
    name: "Factories, warehouses and logistics",
    summary: "Industrial lifts, hydraulic goods lifts and goods elevators.",
    layout: "side",
    wide: true,
  },
  {
    id: "combined",
    name: "Goods and passengers together",
    summary: "Combined goods and passenger lifts for hotels, hospitals and warehouses.",
    layout: "side",
    wide: true,
  },
  {
    id: "dumbwaiters",
    name: "Food and small goods",
    summary: "Stainless steel dumbwaiter for moving items between floors.",
    layout: "side",
    wide: false,
  },
  {
    id: "platforms",
    name: "Platforms and doors",
    summary:
      "Hydraulic platform lift, centre-opening stainless steel doors and telescopic side-opening doors.",
    layout: "back",
    wide: false,
  },
];

export const SYSTEM_OPTIONS = [
  {
    name: "Drives",
    detail: "Hydraulic and AC traction, including gearless. Some models are geared.",
  },
  {
    name: "Machine rooms",
    detail: "With a separate machine room, or machine-room-less (MRL).",
  },
  {
    name: "Doors",
    detail: "Manual and automatic, including centre-opening and telescopic.",
  },
  {
    name: "Materials and finishes",
    detail:
      "Glass, stainless steel and mild steel. Finishes include hairline stainless steel, wood-finish doors and powder-coated panels.",
  },
];

export const SERVICES = [
  {
    name: "Installation",
    detail: "Passenger and home lifts, including selected hospital and residential models.",
  },
  {
    name: "Maintenance",
    detail: `${COMPANY.maintenanceStates}. This coverage applies to maintenance only.`,
  },
  {
    name: "Modernisation",
    detail: "Upgrading existing lifts.",
  },
];

export const FAQS = [
  {
    question: "How much does a lift cost and how is pricing calculated?",
    answer:
      "Pricing is by quotation on request. Cost depends on the number of floors, passenger or load capacity, drive type (hydraulic or AC traction/MRL), door style and cabin finish.",
  },
  {
    question: "What safety approvals and inspections are required?",
    answer:
      "New installations are tested for load, braking, door interlocks and emergency safety circuits, and prepared to meet applicable state lift inspectorate and electrical safety approvals prior to handover.",
  },
  {
    question: "What are the typical manufacturing and installation timelines?",
    answer:
      "Standard production lead time is 4–7 days for stocked or standard configurations. Complete site installation and commissioning timelines are confirmed in your quotation based on shaft readiness and floor count.",
  },
  {
    question: "What does AMC (maintenance) coverage include and where is it available?",
    answer:
      `Annual Maintenance Contracts (AMC) cover scheduled preventive inspections, lubrication, safety checks and breakdown support across ${COMPANY.maintenanceStates}.`,
  },
  {
    question: "What types of lifts does PDN supply?",
    answer:
      "Passenger, home (including single-phase), hospital, goods, industrial and panoramic glass capsule lifts, plus platforms, dumbwaiters and automatic lift doors.",
  },
];

/* ------------------------------------------------------------------ */
/*  What PDN does                                                       */
/* ------------------------------------------------------------------ */

export const PROCESS = [
  {
    title: "Enquiry and quotation",
    text: "Tell us about your building and what you need. Pricing is by quotation on request.",
  },
  {
    title: "Manufacture",
    text: "Passenger and goods lifts made in Chennai, Tamil Nadu, India for homes, hotels, hospitals, offices, shops, factories and warehouses.",
  },
  {
    title: "New installation",
    text: "Passenger and home lifts, including selected hospital and residential models.",
  },
  {
    title: "Maintenance",
    text: `${COMPANY.maintenanceStates}. This coverage applies to maintenance only.`,
  },
  {
    title: "Modernisation",
    text: "Upgrading existing lifts.",
  },
  {
    title: "Options",
    text: "Hydraulic and AC traction drives, including gearless, with some geared models. Manual and automatic doors, and glass, stainless steel or mild steel. Options vary by model.",
  },
];
