import type { V3 } from "./three/kit";

/* ------------------------------------------------------------------ */
/*  Company details: PDN Elevators & Engineering Services              */
/*  Sourced from pdnelevators.com                                     */
/* ------------------------------------------------------------------ */

export const COMPANY = {
  name: "PDN Elevators",
  fullName: "PDN Elevators & Engineering Services",
  tagline: "Built in Chennai. Engineered to IS 14665.",
  proprietor: "Prabhu Selvam",
  phone: "+91 80458 16022",
  phoneLink: "tel:+918045816022",
  altPhone: "+91 79425 61493",
  altPhoneLink: "tel:+917942561493",
  email: "info@pdnelevators.com",
  website: "https://www.pdnelevators.com",
  websiteLabel: "pdnelevators.com",
  gstin: "33CLTPP7807E1ZQ",
  address: {
    line1: "S.F No. 471/A, Konrajkuppam",
    line2: "Saraswathi Nagar, Ayanambakkam",
    city: "Chennai 600095, Tamil Nadu",
    landmark: "Plot No-5, G-1, Kamarajan Street, Kuppusamy Nagar",
  },
  branch: {
    label: "Avadi branch",
    line1: "Survey No. 326/1A1, Kannampalayam Main Road",
    line2: "Vinayakar Street, Kamaraj Nagar",
    city: "Avadi, Chennai 600071, Tamil Nadu",
  },
  stats: [
    { value: "2016", label: "Founded" },
    { value: "500+", label: "Installed" },
    { value: "24/7", label: "Rescue line" },
    { value: "IS 14665", label: "Load tested" },
  ],
};

export const NAV = [
  { href: "#/", path: "/" as const, label: "Assembly" },
  { href: "#/planner", path: "/planner" as const, label: "Planner" },
  { href: "#/products", path: "/products" as const, label: "Products" },
  { href: "#/process", path: "/process" as const, label: "Process" },
  { href: "#/contact", path: "/contact" as const, label: "Contact" },
];

/* ------------------------------------------------------------------ */
/*  The 3D scroll build: realistic assembly sequence                  */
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
  title: "Lifts, built from the rails up.",
  text: "PDN Elevators builds MRL passenger lifts, hydraulic home elevators, hospital bed lifts and goods hoists in Chennai. Scroll to put one together the way our fitters do on site.",
  /** Used instead when the device cannot show 3D. */
  still:
    "PDN Elevators & Engineering Services designs, fabricates and installs passenger, home, hospital and goods lifts across India. Here is the order a traction lift goes up on site.",
};

export const COLOUR_KEY = [
  { tone: "bg-turn", text: "Yellow turns" },
  { tone: "bg-drive", text: "Green drives" },
  { tone: "bg-stop", text: "Red stops" },
];

export const STEPS: Step[] = [
  {
    name: "Rails",
    title: "Plumb lines & rails",
    text: "Two plumb lines drop from the overhead beam to the pit. Machined T-section steel guide rails follow them down, bolted section by section to heavy wall brackets. Every millimetre of ride quality starts here.",
    callouts: [
      { label: "Guide rail", part: "railR0", at: [-0.08, 1.05, 0], dx: 120, dy: -60, small: true },
      { label: "Rail bracket", part: "brackets", at: [-0.87, 1.35, 0.08], dx: -96, dy: -56 },
      { label: "Plumb line", part: "plumbL", at: [0, -9.95, 0], dx: -110, dy: 34, small: true },
    ],
  },
  {
    name: "Machine",
    title: "Gearless traction machine",
    text: "A permanent-magnet synchronous motor sits on twin I-beams right inside the shaft — no machine room overhead. Electromagnetic disc brakes clamp the drum, and a hardened V-groove sheave pulls the ropes.",
    callouts: [
      { label: "PMSM gearless motor", part: "motor", at: [0.2, 0.08, 0.16], dx: 96, dy: -120, small: true },
      { label: "Traction sheave", part: "sheave", at: [0.02, -0.06, 0.262], dx: -190, dy: 150, small: true },
      { label: "Disc brake", part: "brake", at: [-0.02, 0.0, 0.3], dx: 14, dy: -232 },
      { label: "VVVF controller", part: "controller", at: [-0.2, 0.18, 0.14], dx: -92, dy: -70 },
    ],
  },
  {
    name: "Counterweight",
    title: "Counterweight & ropes",
    text: "Cast-iron blocks balance the empty car plus half its rated load. Five high-tensile steel ropes loop over the sheave and diverter pulley so the motor mostly moves the difference between the two sides.",
    callouts: [
      { label: "Counterweight blocks", part: "block8", at: [-0.36, 0, 0.07], dx: -150, dy: 70, small: true },
      {
        label: "5× wire ropes",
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
    title: "Sling & safety gear",
    text: "The car rides inside a steel sling. Bolted underneath are progressive safety wedges wired to a speed governor. Above 115% rated speed, the wedges bite the guide rails and bring the car to a controlled halt.",
    callouts: [
      { label: "Crosshead beam", part: "crosshead", at: [-0.45, 0, 0.1], dx: -96, dy: -64, small: true },
      { label: "Roller guides", part: "crosshead", at: [0.8, 0.17, 0.06], dx: 110, dy: -50 },
      { label: "Safety gear", part: "safetyR", at: [0.05, 0, 0.08], dx: 120, dy: 46, small: true },
    ],
  },
  {
    name: "Cabin",
    title: "Cabin & operating panel",
    text: "Rubber isolation pads decouple the platform from the frame to keep noise out. Brushed steel panels, laminated glass and a full-height car operating panel bolt up inside the shaft.",
    callouts: [
      {
        label: "Operating panel (COP)",
        part: "wallL",
        at: [0.045, 0.62, 0.43],
        dx: -120,
        dy: -110,
        small: true,
      },
      { label: "Laminated glass", part: "wallR", at: [0.01, 0.45, -0.1], dx: 128, dy: -40 },
      { label: "Isolated platform", part: "platform", at: [0.2, 0.06, 0.55], dx: -170, dy: 96, small: true },
    ],
  },
  {
    name: "Doors",
    title: "Synchronised doors",
    text: "A belt-driven VVVF operator on the car roof couples the car door to each landing door as it arrives. Every landing lock is wired in series — the lift will not move unless every floor is closed and latched.",
    callouts: [
      { label: "Door operator", part: "operator", at: [-0.7, 0.02, 0.02], dx: -118, dy: 62, small: true },
      { label: "Landing door", part: "landingDoor0R", at: [0.12, -0.6, 0.02], dx: 190, dy: 90 },
      { label: "Hall call station", part: "entrance0", at: [0.507, -0.09, 0.05], dx: 150, dy: -34 },
    ],
  },
  {
    name: "Power",
    title: "Power & cabin finish",
    text: "The travelling cable feeds the car. The controller runs its checks, the indicators wake up and the cabin lamps come on. Pick a finish for the back wall.",
    callouts: [],
  },
  {
    name: "Ride",
    title: "Take it for a ride",
    text: "Send the car between Ground, 1 and 2. Then cut the ropes to watch the governor trip and the safety wedges lock straight onto the rails.",
    callouts: [
      { label: "Counterweight", part: "cwtFrame", at: [0.4, 0, -0.06], dx: 110, dy: -34, small: true },
    ],
  },
];

/** Shown while the ropes are cut. */
export const CUT_CALLOUT: Callout = {
  label: "Safety gear locked on rail",
  part: "safetyR",
  at: [0.05, 0, 0.08],
  dx: 90,
  dy: 150,
  small: true,
};

/* ------------------------------------------------------------------ */
/*  Lift planner. Sized to PDN Elevators product range                 */
/* ------------------------------------------------------------------ */

export interface LiftSize {
  /** What the button says. */
  label: string;
  kg: number;
  persons: number;
  car: [number, number];
  door: number;
  shaft: [number, number];
}

export interface LiftType {
  id: "people" | "home" | "beds" | "goods";
  name: string;
  product: string;
  where: string;
  unit: string;
  counterweight: "back" | "side";
  maxFloors: number;
  floorHeight: number;
  sizes: LiftSize[];
  startSize: number;
  startFloors: number;
  /** First entry whose `floors` covers the building applies. */
  duty: { floors: number; speed: number; pit: number; headroom: number }[];
}

export const LIFT_TYPES: LiftType[] = [
  {
    id: "people",
    name: "Passenger",
    product: "passenger elevator (MRL / MR)",
    where: "Apartments, offices, IT parks, malls and hotels.",
    unit: "persons",
    counterweight: "back",
    maxFloors: 20,
    floorHeight: 3000,
    startSize: 2,
    startFloors: 6,
    sizes: [
      { label: "4", kg: 272, persons: 4, car: [900, 1000], door: 700, shaft: [1450, 1500] },
      { label: "6", kg: 408, persons: 6, car: [1000, 1250], door: 800, shaft: [1600, 1750] },
      { label: "8", kg: 544, persons: 8, car: [1100, 1400], door: 900, shaft: [1700, 1900] },
      { label: "10", kg: 680, persons: 10, car: [1350, 1400], door: 900, shaft: [1950, 1900] },
      { label: "13", kg: 884, persons: 13, car: [1600, 1400], door: 900, shaft: [2200, 2000] },
      { label: "16", kg: 1088, persons: 16, car: [1800, 1400], door: 1000, shaft: [2400, 2050] },
      { label: "26", kg: 1768, persons: 26, car: [2200, 1400], door: 1200, shaft: [2800, 2100] },
    ],
    duty: [
      { floors: 8, speed: 1.0, pit: 1400, headroom: 3700 },
      { floors: 14, speed: 1.5, pit: 1500, headroom: 4200 },
      { floors: 20, speed: 2.0, pit: 1700, headroom: 4600 },
    ],
  },
  {
    id: "home",
    name: "Home villa",
    product: "hydraulic or gearless home lift",
    where: "Bungalows, duplex villas and quiet retrofits with no machine room.",
    unit: "persons",
    counterweight: "side",
    maxFloors: 5,
    floorHeight: 2900,
    startSize: 1,
    startFloors: 3,
    sizes: [
      { label: "3", kg: 250, persons: 3, car: [800, 1000], door: 700, shaft: [1250, 1250] },
      { label: "4", kg: 320, persons: 4, car: [900, 1200], door: 750, shaft: [1350, 1450] },
      { label: "6", kg: 450, persons: 6, car: [1100, 1400], door: 900, shaft: [1550, 1650] },
    ],
    duty: [{ floors: 5, speed: 0.35, pit: 300, headroom: 2600 }],
  },
  {
    id: "beds",
    name: "Hospital bed",
    product: "hospital bed elevator",
    where: "Hospitals, clinics and diagnostic centres built for full stretchers.",
    unit: "persons",
    counterweight: "side",
    maxFloors: 15,
    floorHeight: 3800,
    startSize: 0,
    startFloors: 5,
    sizes: [
      { label: "15", kg: 1020, persons: 15, car: [1100, 2200], door: 1000, shaft: [2000, 2800] },
      { label: "20", kg: 1360, persons: 20, car: [1300, 2400], door: 1100, shaft: [2200, 3000] },
      { label: "26", kg: 1768, persons: 26, car: [1500, 2700], door: 1200, shaft: [2400, 3300] },
    ],
    duty: [
      { floors: 8, speed: 1.0, pit: 1600, headroom: 4300 },
      { floors: 15, speed: 1.5, pit: 1750, headroom: 4600 },
    ],
  },
  {
    id: "goods",
    name: "Goods hoist",
    product: "industrial goods lift",
    where: "Factories, warehouses, kitchens and workshops with full-width doors.",
    unit: "kg",
    counterweight: "side",
    maxFloors: 10,
    floorHeight: 4200,
    startSize: 1,
    startFloors: 3,
    sizes: [
      { label: "1000", kg: 1000, persons: 13, car: [1300, 1750], door: 1300, shaft: [2200, 2100] },
      { label: "2000", kg: 2000, persons: 26, car: [1600, 2500], door: 1600, shaft: [2600, 2900] },
      { label: "3000", kg: 3000, persons: 40, car: [1900, 2800], door: 1900, shaft: [3000, 3300] },
      { label: "5000", kg: 5000, persons: 65, car: [2400, 3200], door: 2400, shaft: [3600, 3800] },
    ],
    duty: [{ floors: 10, speed: 0.5, pit: 1500, headroom: 4200 }],
  },
];

/* ------------------------------------------------------------------ */
/*  Full product range & services (from pdnelevators.com)             */
/* ------------------------------------------------------------------ */

export interface CatalogItem {
  code: string;
  name: string;
  spec: string;
  summary: string;
  planType?: LiftType["id"];
}

export const CATALOG: CatalogItem[] = [
  {
    code: "01",
    name: "Passenger Elevators",
    spec: "4–26 persons · Auto / manual",
    summary:
      "Stainless steel and glass passenger lifts for apartments, showrooms, hotels and commercial complexes.",
    planType: "people",
  },
  {
    code: "02",
    name: "MRL Elevators",
    spec: "3–20+ persons · 0.75–1.75 m/s",
    summary:
      "Machine room-less gearless traction with VVVF drive, microprocessor control, ARD and infrared door curtains.",
    planType: "people",
  },
  {
    code: "03",
    name: "Home & Hydraulic Lifts",
    spec: "3–6 persons · 300–500 kg",
    summary:
      "Single-phase and automatic fluid-driven lifts for villas and low-rise homes (G+3 to G+5) with minimal pit depth.",
    planType: "home",
  },
  {
    code: "04",
    name: "Capsule / Glass Lifts",
    spec: "4–10 persons · 272–680 kg",
    summary:
      "Toughened panoramic half-round or custom-shape glass cabins on traction or smooth hydraulic drives.",
    planType: "people",
  },
  {
    code: "05",
    name: "Hospital Bed Elevators",
    spec: "15–26 persons · 1020–1768 kg",
    summary:
      "Deep stretcher-ready cabins engineered for smooth acceleration, level stops and healthcare hygiene.",
    planType: "beds",
  },
  {
    code: "06",
    name: "Goods & Industrial Lifts",
    spec: "1000–5000 kg · Heavy-duty",
    summary:
      "Freight and goods-cum-passenger lifts in hydraulic or traction builds for factories, warehouses and workshops.",
    planType: "goods",
  },
  {
    code: "07",
    name: "Dumbwaiters",
    spec: "SS / MS · Bi-parting doors",
    summary:
      "Compact service lifts for food, documents and kitchen loads across hotels, restaurants and hospitals.",
  },
];

export const SERVICES = [
  {
    name: "Installation",
    detail:
      "Turnkey mechanical and electrical setup for glass, stainless steel, hydraulic and traction systems tailored to site conditions.",
  },
  {
    name: "Maintenance & AMC",
    detail:
      "Monthly, quarterly or custom preventive service plans with full safety inspections, genuine spares and 24/7 breakdown response.",
  },
  {
    name: "Modernization",
    detail:
      "Upgrading older controllers, VVVF drives, cabin interiors and safety interlocks without replacing the entire shaft structure.",
  },
];

/* ------------------------------------------------------------------ */
/*  How we work: PDN Engineering Process                              */
/* ------------------------------------------------------------------ */

export const PROCESS = [
  {
    title: "Site survey",
    text: "Laser-measured shaft, pit depth, headroom and power feed checked against IS 14665.",
  },
  {
    title: "GA drawings",
    text: "Scaled CAD shaft layout, bracket centres and beam loads sent to your architect in 48 hours.",
  },
  {
    title: "Fabrication",
    text: "Cabins cut in-house in Chennai. Motors, drives and controllers bench-tested before dispatch.",
  },
  {
    title: "Installation",
    text: "Rails, machine, counterweight, sling, cabin and doors go up in the exact order shown above.",
  },
  {
    title: "Load testing",
    text: "125% overload drop test, governor trip and buffer check signed off before handover.",
  },
  {
    title: "Aftercare",
    text: "Scheduled AMC visits, genuine spares and a 24/7 Chennai breakdown response team.",
  },
];
