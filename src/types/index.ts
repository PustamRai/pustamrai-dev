export type SkillGroup = {
  category: string;
  items: string[];
};

export type SocialLinks = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "x";
};

export type Project = {
  title: string;
  summary: string;
  image: string;
  stack: string[];
  github: string;
  website: string;
};
