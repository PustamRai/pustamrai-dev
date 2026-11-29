export type SkillGroup = {
  category: string;
  items: string[];
};

export type SocialLinks = {
  label: string
  href: string
  icon: "github" | "linkedin"
}

export type Project = {
  title: string;
  summary: string;
  image: string;
  github: string;
  website: string;
};
