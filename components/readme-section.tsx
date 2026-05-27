"use client";

import { FileText, Pencil } from "lucide-react";

export function ReadmeSection() {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">PrimMiya</span>
          <span className="text-sm text-muted-foreground">/</span>
          <span className="text-sm font-medium text-foreground">My Info</span>
        </div>
        <button className="p-1.5 hover:bg-secondary rounded-md transition-colors">
          <Pencil className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 prose prose-invert max-w-none">
        <h1 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          Hey there! <span className="animate-wave inline-block">👋</span>
        </h1>

        <p className="text-muted-foreground leading-relaxed mb-4">
          I&apos;m a{" "}
          <span className="text-primary font-medium">Frontend Developer</span>{" "}
          passionate about crafting beautiful and responsive web interfaces.
          I love open source, TypeScript, and turning complex ideas into
          delightful user experiences.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-6 mb-3">
          🔧 Technologies & Tools
        </h2>

        <div className="flex flex-wrap gap-2 mb-4">
          {[
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "Figma",
            "Framer Motion",
            "Storybook",
            "Vite",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium bg-secondary text-foreground rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <h2 className="text-lg font-semibold text-foreground mt-6 mb-3">
          📫 Get in Touch
        </h2>

        <div className="flex flex-wrap gap-3">
          {[
            { label: "LinkedIn", href: "#" },
            { label: "Twitter", href: "#" },
            { label: "Email", href: "#" },
            { label: "Website", href: "#" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm font-medium bg-secondary hover:bg-secondary/80 text-foreground rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}