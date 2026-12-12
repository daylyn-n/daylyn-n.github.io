export interface Project {
  title: string;
  desc: string;
  githubUrl: string;
  tags: string[];
  image?: string;
}

export interface Experience {
  role: string;
  organization: string;
  desc: string;
  startDate: string;
  endDate: string | "Present";
}

export interface Homelab {
  desc: string;
  features: string;
  image?: string;
}
