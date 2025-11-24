export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint?: string;
  link: string;
  github?: string;
  tags: string[];
}

export interface Skill {
  id: string;
  name: string;
  proficiency: number;
  category: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
  grade?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuerLogoUrl: string;
  credentialUrl: string;
  skills: string[];
  date: string;
}
