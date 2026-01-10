export interface Project {
  title: string;
  description: string;
  link: string;
}

export interface Portfolio {
  name: string;
  role: string;
  about: string;
  skills: string[];
  projects: Project[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
  };
}
