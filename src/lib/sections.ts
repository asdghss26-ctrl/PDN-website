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

/** No verified completed installations yet, so this stays empty until PDN supplies them. */
export const PROJECTS: Project[] = [];

export const CERTIFICATIONS: Certification[] = [];

/** No approved enquiry destination yet, so the form stays hidden. */
export const ENQUIRY_FORM: ContactFormConfig | null = null;
