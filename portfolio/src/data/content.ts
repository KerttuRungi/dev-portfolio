import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import {
  SiDotnet,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";

export const navLinks = [
  { label: "Contents", href: "/#top" },
  { label: "Profile", href: "/#profile" },
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Hire me", href: "/#contact" },
];

export const email = "kerttu.rungi@gmail.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/KerttuRungi" },
  // Placeholder profile URL, to be replaced
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
];

// Placeholder copy, to be replaced
export const about =
  "I am a full-stack web developer who enjoys turning rough ideas into reliable, well-crafted products. I care about clean interfaces, maintainable code and the details that make software pleasant to use.";

// Placeholder copy from the design, to be replaced
export const aboutPerspective = {
  title: ["The", "Perspective"],
  paragraphs: [
    "Good design starts with curiosity. I look for the story behind a problem, then turn complexity into something clear, useful and human.",
    "A balance of bold ideas and thoughtful choices — with people at the centre.",
  ],
};

export const aboutTimeline = [
  {
    year: "2024",
    title: ["The", "Process"],
    paragraphs: [
      "Explore, make, refine. I move from questions and early sketches to layouts and prototypes, testing ideas as they take shape.",
      "Collaboration keeps the work honest. Every iteration is a chance to make it better.",
    ],
  },
  {
    year: "2026",
    title: ["The", "Details"],
    paragraphs: [
      "The small things shape the whole experience. Typography, rhythm and interaction work together to make a design feel considered.",
      "Clear systems. Purposeful choices. A consistent thread from the first idea to the final touch.",
    ],
  },
];

export const career = [
  {
    role: "Full-stack developer",
    company: "Company name",
    period: "2024 — now",
  },
  { role: "Web developer", company: "Company name", period: "2022 — 2024" },
  { role: "Junior developer", company: "Company name", period: "2020 — 2022" },
];

// Placeholder copy from the design, to be replaced
export const technicalSkillsIntro =
  "Good design starts with curiosity. I look for the story behind a problem, then turn complexity into something clear, useful and human.";

export type SkillGroup = "Frontend" | "Backend" | "Data" | "Tooling";

export const skillGroups: SkillGroup[] = ["Frontend", "Backend", "Data", "Tooling"];

export const technicalSkills: { name: string; icon: IconType; group: SkillGroup }[] = [
  { name: "React", icon: SiReact, group: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, group: "Frontend" },
  { name: "TypeScript", icon: SiTypescript, group: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, group: "Frontend" },
  { name: "Vite", icon: SiVite, group: "Frontend" },
  { name: ".NET", icon: SiDotnet, group: "Backend" },
  { name: "FastAPI", icon: SiFastapi, group: "Backend" },
  { name: "Node.js", icon: SiNodedotjs, group: "Backend" },
  { name: "PostgreSQL", icon: SiPostgresql, group: "Data" },
  { name: "SQL Server", icon: DiMsqlServer, group: "Data" },
  { name: "Git", icon: SiGit, group: "Tooling" },
  { name: "GitHub Actions", icon: SiGithubactions, group: "Tooling" },
];

export type Project = {
  slug: string;
  title: string;
  year: string;
  description: string;
  tech: string[];
  details: string[];
  repo: string;
};

export const projects: Project[] = [
  {
    slug: "overwatch-stats",
    title: "Overwatch Stats",
    year: "2026",
    description:
      "Full-stack app for collecting and comparing Overwatch player profiles pulled from the public OverFast API.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "SQLModel",
      "Alembic",
      "PostgreSQL",
      "GitHub Actions",
    ],
    details: [
      "Search for a player by BattleTag (username-1234) and fetch their profile through the backend.",
      "Add players to, remove them from, and list a comparison list stored in the database.",
      "A backend proxy exposes a player stats summary endpoint.",
      "GitHub Actions runs pytest for the backend and a build for the frontend.",
    ],
    repo: "https://github.com/KerttuRungi/overwatch-stats",
  },
  {
    slug: "outfit-rating-application",
    title: "Outfit Rating Application",
    year: "2025",
    description:
      "Thesis project where users share outfit posts with images and rate each other's looks.",
    tech: [
      "ASP.NET Core",
      ".NET 8",
      "Next.js",
      "React",
      "Tailwind CSS",
      "SQL Server",
      "Entity Framework Core",
      "Jest",
    ],
    details: [
      "Create outfit posts with images, a title, a description and a style filter.",
      "Rate outfits on a 1-5 star scale and browse posts from all users.",
      "Profile page with your own posts and average rating.",
      "Registration and login with ASP.NET Identity and cookie sessions; rate limiting on the API.",
    ],
    repo: "https://github.com/KerttuRungi/outfit-rating-application",
  },
  {
    slug: "recipe-blog",
    title: "RecipeBlog",
    year: "2025",
    description: "A recipe API and website, built together with a teammate.",
    tech: ["Node.js", "npm", "REST API"],
    details: [
      "Split into a backend-api and a frontend-site.",
      "The API serves recipes to the site and runs locally on port 9090.",
    ],
    repo: "https://github.com/KerttuRungi/RecipeBlog",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

// Derived from the data above so the numbers stay true as content changes
export const projectStats = [
  { count: pad(projects.length), label: "Selected projects" },
  { count: pad(technicalSkills.length), label: "Tools in my stack" },
  { count: "01", label: "Thesis project" },
  {
    count: String(Math.max(...projects.map((p) => Number(p.year)))),
    label: "Latest release",
  },
];
