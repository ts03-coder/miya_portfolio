import Link from "next/link";
import { notFound } from "next/navigation";
import { ProfileHeader } from "@/components/profile-header";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { ProfileNav } from "@/components/profile-nav";
import { 
  ArrowLeft, 
  Circle, 
  ExternalLink, 
  Github, 
  Calendar,
  CheckCircle2,
  Package
} from "lucide-react";
import { PROJECTS, getProjectBySlug, type Project } from "@/lib/projects-data";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

function StatusBadge({ status }: { status: Project["status"] }) {
  const styles = {
    active: "bg-primary/20 text-primary border-primary/30",
    completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    archived: "bg-muted text-muted-foreground border-border",
  };

  const labels = {
    active: "Active",
    completed: "Completed",
    archived: "Archived",
  };

  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <ProfileHeader />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <ProfileNav />

        <div className="flex flex-col lg:flex-row gap-8 mt-6">
          {/* Sidebar */}
          <ProfileSidebar />

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Back link */}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to projects
            </Link>

            {/* Project Header */}
            <div className="rounded-lg border border-border bg-card p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Package className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-xl font-semibold text-foreground">
                      {project.name}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                </div>
                <StatusBadge status={project.status} />
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-secondary text-foreground border border-border rounded-md hover:bg-secondary/80 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View Source
                  </a>
                )}
              </div>
            </div>

            {/* Project Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Language */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Language
                </h3>
                <div className="flex items-center gap-2">
                  <Circle 
                    className="w-3 h-3 fill-current" 
                    style={{ color: project.languageColor }} 
                  />
                  <span className="text-sm font-medium text-foreground">
                    {project.language}
                  </span>
                </div>
              </div>

              {/* Timeline */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Timeline
                </h3>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{formatDate(project.startDate)}</span>
                  {project.endDate && (
                    <>
                      <span className="text-muted-foreground">-</span>
                      <span>{formatDate(project.endDate)}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Status
                </h3>
                <StatusBadge status={project.status} />
              </div>
            </div>

            {/* Technologies */}
            <div className="rounded-lg border border-border bg-card p-6 mb-6">
              <h2 className="text-base font-medium text-foreground mb-4">
                Technologies
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-sm rounded-md bg-secondary text-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="rounded-lg border border-border bg-card p-6 mb-6">
              <h2 className="text-base font-medium text-foreground mb-4">
                Key Features
              </h2>
              <ul className="space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Description */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-base font-medium text-foreground mb-4">
                About This Project
              </h2>
              <div className="prose prose-sm prose-invert max-w-none">
                {project.longDescription.split("\n\n").map((paragraph, index) => (
                  <p 
                    key={index} 
                    className="text-sm text-muted-foreground leading-relaxed mb-4 last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
            </svg>
            <span>© 2026 Portfolio</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {["Terms", "Privacy", "Security", "Status", "Docs", "Contact", "API", "Blog", "About"].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  className="hover:text-primary hover:underline"
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
