import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Dokan",
    summary: "A full-stack e-commerce application built with the MERN stack.",
    image: "/projects/dokan.png",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/PustamRai/dokan",
    website: "https://dokan-liart.vercel.app",
  },
  {
    title: "eBook",
    summary:
      "A Next.js and TypeScript app for ebooks, with cover and PDF uploads handled through Cloudinary.",
    image: "/projects/ebook.png",
    stack: ["Next.js", "TypeScript", "Cloudinary"],
    github: "https://github.com/PustamRai/eBooks",
    website: "https://ebook-digital.vercel.app",
  },
];
