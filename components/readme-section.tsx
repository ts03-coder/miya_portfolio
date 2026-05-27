"use client";

import { FileText, Pencil } from "lucide-react";

export function ReadmeSection() {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">alexdev</span>
          <span className="text-sm text-muted-foreground">/</span>
          <span className="text-sm font-medium text-foreground">alexdev</span>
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
          I&apos;m a <span className="text-primary font-medium">Full Stack Developer</span> with a passion for creating elegant solutions to complex problems. 
          I specialize in building modern web applications using cutting-edge technologies.
        </p>
        
        <h2 className="text-lg font-semibold text-foreground mt-6 mb-3">🔧 Technologies & Tools</h2>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker", "AWS"].map((tech) => (
            <span key={tech} className="px-3 py-1 text-xs font-medium bg-secondary text-foreground rounded-full">
              {tech}
            </span>
          ))}
        </div>
        
        <h2 className="text-lg font-semibold text-foreground mt-6 mb-3">📊 GitHub Stats</h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Stars", value: "4.2k" },
            { label: "Total Commits", value: "2.8k" },
            { label: "Total PRs", value: "384" },
            { label: "Contributed to", value: "67" },
          ].map((stat) => (
            <div key={stat.label} className="p-3 bg-secondary/50 rounded-lg text-center">
              <div className="text-xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
        
        <h2 className="text-lg font-semibold text-foreground mt-6 mb-3">📫 Get in Touch</h2>
        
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
