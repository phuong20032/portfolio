export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

// TODO: fill with real certifications
export const certifications: Certification[] = [];
