import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ebook",
    title: "eBook",
    summary:
      "A Next.js and TypeScript app for ebooks, with cover and PDF uploads handled through Cloudinary.",
    stack: ["Next.js", "TypeScript", "Cloudinary"],
  },
  {
    slug: "dokan",
    title: "Dokan",
    summary: "A full-stack e-commerce application built with the MERN stack.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
];
