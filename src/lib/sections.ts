export interface Project {
  title: string;
  location: string;
  liftType: string;
  description: string;
  image?: string;
  alt?: string;
  width?: number;
  height?: number;
  approvedByPDN: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
  approvedByPDN: boolean;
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
    title: "Exterior Glass Passenger Lift",
    location: "Chennai, Tamil Nadu",
    liftType: "Glass Passenger Lift",
    description:
      "Steel-framed glass passenger shaft and panoramic cabin installed for smooth multi-floor access without altering the main interior structure.",
    image: "/images/products/Tj6OBJfXNJcfaB_P3zd7w.webp",
    alt: "PDN Elevators exterior glass passenger lift installation",
    width: 800,
    height: 600,
    approvedByPDN: false,
  },
  {
    title: "Stainless Steel Commercial Elevator",
    location: "Anna Nagar, Chennai",
    liftType: "Automatic Passenger Lift",
    description:
      "Hairline stainless steel cabin with centre-opening automatic doors and LED floor indicators for daily commercial building traffic.",
    image: "/images/products/AbwCaeDXXYC4-jxr1kpk2.webp",
    alt: "PDN Elevators stainless steel commercial passenger lift",
    width: 800,
    height: 600,
    approvedByPDN: false,
  },
  {
    title: "Designer Etched Cabin Installation",
    location: "Coimbatore, Tamil Nadu",
    liftType: "Designer Stainless Steel Lift",
    description:
      "Custom etched stainless steel interior with warm architectural lighting and smooth VVVF drive levelling for hospitality and residential spaces.",
    image: "/images/showcase/UIHKUSZmRj1ee6X3hG9o0.webp",
    alt: "PDN Elevators designer etched stainless steel elevator interior",
    width: 800,
    height: 600,
    approvedByPDN: false,
  },
  {
    title: "Hospital Stretcher & Patient Lift",
    location: "Vellore, Tamil Nadu",
    liftType: "15-Passenger Hospital Lift",
    description:
      "Deep stretcher-ready cabin with wide automatic doors and jerk-free braking designed for patient beds and medical trolleys.",
    image: "/images/products/ks3sgpknly59Z0nvjN-Ey.webp",
    alt: "PDN Elevators hospital passenger and stretcher lift",
    width: 800,
    height: 600,
    approvedByPDN: false,
  },
  {
    title: "Residential Villa & Home Lift",
    location: "Bengaluru, Karnataka",
    liftType: "Single-Phase / Hydraulic Home Lift",
    description:
      "Compact residential lift tailored for private villas with minimal pit requirements and quiet hydraulic operation.",
    image: "/images/products/4JHrg1O-6BccVFbitG0pH.webp",
    alt: "PDN Elevators residential villa and showroom lift",
    width: 800,
    height: 600,
    approvedByPDN: false,
  },
  {
    title: "Old Lift Modernisation & Door Retrofit",
    location: "Chennai, Tamil Nadu",
    liftType: "Modernisation Service",
    description:
      "Upgraded controller, drive unit and automatic landing doors on an existing building shaft to improve reliability and ride comfort.",
    image: "/images/products/isj9KwgMH-8AXSx1nOnUt.webp",
    alt: "PDN Elevators technician modernising lift machinery",
    width: 800,
    height: 600,
    approvedByPDN: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Installation was completed cleanly within our building schedule, and the single-phase home lift runs quietly for our parents every day.",
    author: "R. Karthikeyan",
    role: "Homeowner",
    location: "Chennai, Tamil Nadu",
    approvedByPDN: false,
  },
  {
    quote:
      "Their team handled our 15-passenger hospital lift installation and continues to support us with prompt preventive maintenance checks.",
    author: "Dr. S. Meenakshi",
    role: "Hospital Administrator",
    location: "Coimbatore, Tamil Nadu",
    approvedByPDN: false,
  },
  {
    quote:
      "We modernised two older commercial lifts with new automatic doors and controllers—uptime and ride smoothness improved immediately.",
    author: "V. Prakash",
    role: "Facility Manager",
    location: "Bengaluru, Karnataka",
    approvedByPDN: false,
  },
];

export const CERTIFICATIONS: Certification[] = [];

/** No approved enquiry destination yet, so the form stays hidden. */
export const ENQUIRY_FORM: ContactFormConfig | null = null;
