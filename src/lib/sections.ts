export interface Project {
  title: string;
  location: string;
  description: string;
  image?: string;
  alt?: string;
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

/** No verified projects or certificates in the project yet, so these sections stay hidden. */
export const PROJECTS: Project[] = [];
export const CERTIFICATIONS: Certification[] = [];

/** No approved enquiry destination yet, so the form stays hidden. */
export const ENQUIRY_FORM: ContactFormConfig | null = null;
