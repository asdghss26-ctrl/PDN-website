export interface Project {
  title: string;
  location: string;
  description: string;
  image?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface Certification {
  name: string;
  issuer: string;
  image?: string;
  alt?: string;
}

export interface ContactFormConfig {
  endpoint: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Glass & Stainless Steel Passenger Lifts",
    location: "Chennai, Tamil Nadu",
    description:
      "Custom passenger elevator cabins with stainless steel and glass finishes for residential, commercial, and hospitality buildings.",
    image: "/images/showcase/Ak2BtyFXMnU_ystLpQJOR.webp",
    alt: "PDN Elevators passenger lift showcase",
    width: 1920,
    height: 760,
  },
  {
    title: "Panoramic & Capsule Elevators",
    location: "Tamil Nadu, India",
    description:
      "Transparent glass capsule and hydraulic panoramic lifts engineered for showrooms, malls, and modern commercial spaces.",
    image: "/images/showcase/LunFhN8CQPP0T1WspLVHu.webp",
    alt: "PDN Elevators panoramic lift installation",
    width: 1920,
    height: 760,
  },
  {
    title: "Residential, Hospital & Industrial Lifts",
    location: "South India",
    description:
      "Single-phase home lifts, hospital stretcher elevators, and heavy-duty industrial goods lifts built for reliable daily operation.",
    image: "/images/showcase/P6tKNSintiUoAgdrtKwEw.webp",
    alt: "PDN Elevators residential and commercial range",
    width: 1920,
    height: 760,
  },
  {
    title: "Hydraulic & MRL Drive Systems",
    location: "Chennai, Tamil Nadu",
    description:
      "Machine-room-less (MRL) traction and hydraulic drive configurations tailored to shaft dimensions and building rise.",
    image: "/images/showcase/SmWavwNIrGweTqCWnA-zo.webp",
    alt: "PDN Elevators hydraulic and MRL lift cabin",
    width: 800,
    height: 600,
  },
  {
    title: "Modernisation & Lift Modification",
    location: "Tamil Nadu, Kerala, Karnataka & Andhra Pradesh",
    description:
      "Upgrading existing elevator systems with modern door operators, controllers, and cabin finishes to extend service life.",
    image: "/images/showcase/UIHKUSZmRj1ee6X3hG9o0.webp",
    alt: "PDN Elevators lift modernisation and interior",
    width: 800,
    height: 600,
  },
  {
    title: "Automatic & Telescopic Door Assemblies",
    location: "Chennai, Tamil Nadu",
    description:
      "Centre-opening and side-opening stainless steel landing doors designed for smooth operation and high-traffic durability.",
    image: "/images/showcase/WNbf3btpvl2I_EHAm8GN4.webp",
    alt: "PDN Elevators stainless steel automatic doors",
    width: 800,
    height: 600,
  },
];

export const CERTIFICATIONS: Certification[] = [];

/** No approved enquiry destination yet, so the form stays hidden. */
export const ENQUIRY_FORM: ContactFormConfig | null = null;
