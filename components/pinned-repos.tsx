"use client";

import Link from "next/link";
import { Circle, ExternalLink } from "lucide-react";

interface ProjectData {
  name: string;
  slug: string;
  description: string;
  language: string;
  languageColor: string;
  url: string;
}

const RECENT_PROJECTS: ProjectData[] = [
  {
    name: "next-portfolio",
    slug: "next-portfolio",
    description: "My personal portfolio built with Next.js, TypeScript, and Tailwind CSS",
    language: "TypeScript",
    languageColor: "#3178c6",
    url: "#",
  },
  {
    name: "react-hooks-collection",
    slug: "react-hooks-collection",
    description: "A collection of useful custom React hooks for everyday development",
    language: "TypeScript",
    languageColor: "#3178c6",
    url: "#",
  },
  {
    name: "api-toolkit",
    slug: "api-toolkit",
    description: "Lightweight REST API utilities for Node.js applications",
    language: "JavaScript",
    languageColor: "#f1e05a",
    url: "#",
  },
  {
    name: "ui-components",
    slug: "ui-components",
    description: "Beautiful, accessible UI components built with React and Tailwind",
    language: "TypeScript",
    languageColor: "#3178c6",
    url: "#",
  },
  {
    name: "cli-tools",
    slug: "cli-tools",
    description: "Command line utilities to boost developer productivity",
    language: "Go",
    languageColor: "#00ADD8",
    url: "#",
  },
  {
    name: "algo-visualizer",
    slug: "algo-visualizer",
    description: "Interactive visualizations for common algorithms and data structures",
    language: "JavaScript",
    languageColor: "#f1e05a",
    url: "#",
  },
];

function ProjectCard({ project }: { project: ProjectData }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-muted-foreground" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
          </svg>
          <Link href={project.url} className="text-sm font-semibold text-primary hover:underline">
            {project.name}
          </Link>
        </div>
        <Link 
          href={project.url}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
      
      <p className="text-xs text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
        {project.description}
      </p>
      
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Circle className="w-3 h-3 fill-current" style={{ color: project.languageColor }} />
          <span>{project.language}</span>
        </div>
      </div>
    </div>
  );
}

export function RecentProjects() {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-medium text-foreground">
          Recent Projects
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RECENT_PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
