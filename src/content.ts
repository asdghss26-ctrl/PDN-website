import type { V3 } from "./three/kit";

/* ------------------------------------------------------------------ */
/*  Company details: PDN Elevators & Engineering Services              */
/*  Sourced from pdnelevators.com                                     */
/* ------------------------------------------------------------------ */

export const COMPANY = {
  name: "PDN Elevators",
  fullName: "PDN Elevators & Engineering Services",
  tagline: "Engineering Precision in Vertical Transportation Since 2016",
  proprietor: "Mr. Prabhu Selvam",
  phone: "+91 80458 16022",
  phoneLink: "tel:+918045816022",
  altPhone: "+91 79425 61493",
  altPhoneLink: "tel:+917942561493",
  email: "info@pdnelevators.com",
  gstin: "33CLTPP7807E1ZQ",
  address: {
    line1: "S.F No. 471/A, Konrajkuppam",
    line2: "Saraswathi Nagar, Ayanambakkam",
    city: "Chennai - 600095, Tamil Nadu, India",
    landmark: "Plot No-5, G-1, Kamarajan Street, Kuppusamy Nagar",
  },
  stats: [
    { value: "2016", label: "Established" },
    { value: "500+", label: "Lifts Installed" },
    { value: "24/7", label: "Breakdown Support" },
    { value: "100%", label: "Tested to IS 14665" },
  ],
};

export const NAV = [
  { href: "#build", label: "3D Assembly" },
  { href: "#plan", label: "Lift Planner" },
  { href: "#process", label: "Engineering Process" },
  { href: "#contact", label: "Contact & Quote" },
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
  text: "PDN Elevators designs, manufactures and installs MRL gearless traction lifts, hydraulic home elevators, commercial passenger lifts and industrial goods hoists. Scroll to assemble a lift step-by-step as our Chennai installation engineers do on site.",
  /** Used instead when the device cannot show 3D. */
  still:
    "PDN Elevators & Engineering Services manufactures and installs passenger, hospital, residential and goods elevators across India. Here is how our traction elevators assemble.",
};

export const COLOUR_KEY = [
  { tone: "bg-turn", text: "Yellow parts turn" },
  { tone: "bg-drive", text: "Green parts drive" },
  { tone: "bg-stop", text: "Red parts stop" },
];

export const STEPS: Step[] = [
  {
    name: "Rails",
    title: "Plumb lines & guide rails",
    text: "Two laser-calibrated plumb lines drop from the overhead beam to the pit. Machined T-section steel guide rails follow them precisely, lowered into the concrete shaft length by length and bolted with heavy-duty rail brackets. Every millimetre of ride smoothness depends on this alignment.",
    callouts: [
      { label: "Machined guide rail", part: "railR0", at: [-0.08, 1.05, 0], dx: 120, dy: -60, small: true },
      { label: "Heavy rail bracket", part: "brackets", at: [-0.87, 1.35, 0.08], dx: -96, dy: -56 },
      { label: "Calibrated plumb line", part: "plumbL", at: [0, -9.95, 0], dx: -110, dy: 34, small: true },
    ],
  },
  {
    name: "Machine",
    title: "MRL gearless permanent magnet motor",
    text: "A high-efficiency synchronous gearless traction motor is hoisted onto twin I-beams anchored at the top of the shaft. Twin electromagnetic disc brakes clamp the drum, while hardened V-grooves on the traction sheave provide friction drive without requiring a separate machine room overhead.",
    callouts: [
      { label: "PMSM gearless motor", part: "motor", at: [0.2, 0.08, 0.16], dx: 96, dy: -120, small: true },
      { label: "Hardened traction sheave", part: "sheave", at: [0.02, -0.06, 0.262], dx: -190, dy: 150, small: true },
      { label: "Fail-safe disc brake", part: "brake", at: [-0.02, 0.0, 0.3], dx: 14, dy: -232 },
      { label: "VVVF microprocessor controller", part: "controller", at: [-0.2, 0.18, 0.14], dx: -92, dy: -70 },
    ],
  },
  {
    name: "Counterweight",
    title: "Dynamic counterweight balancing",
    text: "The counterweight stack balances the full car dead-weight plus 45–50% of the rated passenger load. Five certified high-tensile steel wire ropes loop across the sheave and diverter pulley, drastically cutting motor power consumption and ensuring effortless traction.",
    callouts: [
      { label: "Cast iron counterweights", part: "block8", at: [-0.36, 0, 0.07], dx: -150, dy: 70, small: true },
      {
        label: "5x high-tensile wire ropes",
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
    title: "Structural sling & safety gear",
    text: "The car rides within a rigid steel sling frame. Bolted underneath are the bi-directional progressive safety gear wedges, wired to the overhead centrifugal speed governor. If speed exceeds 115% of nominal velocity, the wedges bite into the guide rail flanks and lock the car.",
    callouts: [
      { label: "Sling crosshead & channel", part: "crosshead", at: [-0.45, 0, 0.1], dx: -96, dy: -64, small: true },
      { label: "Polyurethane roller guides", part: "crosshead", at: [0.8, 0.17, 0.06], dx: 110, dy: -50 },
      { label: "Progressive safety gear", part: "safetyR", at: [0.05, 0, 0.08], dx: 120, dy: 46, small: true },
    ],
  },
  {
    name: "Cabin",
    title: "Cabin enclosure & COP panel",
    text: "Isolation rubber dampers decouple the cabin platform from the structural frame for whisper-quiet travel. Heavy-gauge stainless steel side panels, panoramic glass walls and full-height car operating panels (COP) with dot-matrix indicators bolt together inside the shaft.",
    callouts: [
      {
        label: "Car Operating Panel (COP)",
        part: "wallL",
        at: [0.045, 0.62, 0.43],
        dx: -120,
        dy: -110,
        small: true,
      },
      { label: "Panoramic laminated glass", part: "wallR", at: [0.01, 0.45, -0.1], dx: 128, dy: -40 },
      { label: "Vibration-damped platform", part: "platform", at: [0.2, 0.06, 0.55], dx: -170, dy: 96, small: true },
    ],
  },
  {
    name: "Doors",
    title: "Synchronised VVVF automatic doors",
    text: "A variable-frequency belt-driven door operator on the car roof couples mechanical clutches to both the car and landing door panels. Landing doors remain mechanically interlocked and electrically monitored; the elevator will not energise until every lock circuit is confirmed shut.",
    callouts: [
      { label: "VVVF door drive operator", part: "operator", at: [-0.7, 0.02, 0.02], dx: -118, dy: 62, small: true },
      { label: "Center-opening landing door", part: "landingDoor0R", at: [0.12, -0.6, 0.02], dx: 190, dy: 90 },
      { label: "Landing call station (LOP)", part: "entrance0", at: [0.507, -0.09, 0.05], dx: 150, dy: -34 },
    ],
  },
  {
    name: "Power",
    title: "Commissioning & custom finishes",
    text: "Power is supplied through the travelling cable. Microprocessor boards initialise self-diagnostics, landing position indicators illuminate, and cabin lights strike. Select from PDN's premium architectural finishes for the rear wall panel.",
    callouts: [],
  },
  {
    name: "Ride",
    title: "Test ride & safety gear demonstration",
    text: "Operate the lift between Ground, Floor 1 and Floor 2. Test the emergency brake system: trigger 'Cut the ropes' to witness the governor trip and watch the safety wedges grip the rails with emergency braking sparks.",
    callouts: [
      { label: "Balanced counterweight", part: "cwtFrame", at: [0.4, 0, -0.06], dx: 110, dy: -34, small: true },
    ],
  },
];

/** Shown while the ropes are cut. */
export const CUT_CALLOUT: Callout = {
  label: "Progressive safety gear locked on rail",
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
    name: "Commercial Passenger",
    product: "automatic passenger elevator (MRL / MR)",
    where: "Commercial complexes, IT parks, malls, residential apartments and hotels.",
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
    name: "Residential Villa Lift",
    product: "hydraulic & gearless home elevator",
    where: "Private bungalows, duplex villas and low-noise indoor retrofits without machine room.",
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
    name: "Hospital Bed Lift",
    product: "hospital stretcher & bed elevator",
    where: "Hospitals, nursing homes, clinics and diagnostic centres. Built for stretchers and medical escorts.",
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
    name: "Industrial Goods Lift",
    product: "heavy-duty freight & cargo hoist",
    where: "Manufacturing plants, warehouses, commercial kitchens and workshops with full-width loading.",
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
/*  How we work: PDN Engineering Process                              */
/* ------------------------------------------------------------------ */

export const PROCESS = [
  {
    title: "1. Site Survey & Laser Audit",
    text: "Our engineers inspect your civil shaft, measure pit depth, overhead clearances, 3-phase/single-phase power feeds, and validate IS 14665 code compliance.",
  },
  {
    title: "2. GA Drawings & Structural Calc",
    text: "Within 48 hours, receive comprehensive General Arrangement (GA) CAD drawings detailing exact shaft dimensions, rail bracket spacing, and beam reaction loads for your architect.",
  },
  {
    title: "3. Factory Fabrication & Bench Test",
    text: "At our Chennai facility, we laser-cut stainless steel cabins, build precision slings, and bench-test the PMSM gearless motor, controller microprocessors, and VVVF drive before dispatch.",
  },
  {
    title: "4. Modular On-Site Installation",
    text: "Rails, overhead bedplates, motor, counterweight stack, car frame, cabin panels and door operators assemble cleanly in the precise order demonstrated in our 3D animation.",
  },
  {
    title: "5. Load Testing & Certification",
    text: "We execute full 125% rated overload safety gear trip tests, governor dynamic verification, buffer compression analysis, and issue official commissioning compliance certificates.",
  },
  {
    title: "6. AMC & 24/7 Breakdown Care",
    text: "Supported by our dedicated Chennai service division with 24/7 emergency response, genuine spare parts, preventive maintenance visits, and elevator modernization programs.",
  },
];
