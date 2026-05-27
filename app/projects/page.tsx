import Link from "next/link";
import { ProfileHeader } from "@/components/profile-header";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { ProfileNav } from "@/components/profile-nav";
import { Circle, ExternalLink, Github, Search } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/projects-data";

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

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-border bg-card p-5 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-muted-foreground" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
          </svg>
          <Link 
            href={`/projects/${project.slug}`} 
            className="text-sm font-semibold text-primary hover:underline"
          >
            {project.name}
          </Link>
        </div>
        <StatusBadge status={project.status} />
      </div>
      
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 text-xs rounded-md bg-secondary text-muted-foreground"
          >
            {tech}
          </span>
        ))}
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Circle className="w-3 h-3 fill-current" style={{ color: project.languageColor }} />
            <span>{project.language}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const activeProjects = PROJECTS.filter((p) => p.status === "active");
  const completedProjects = PROJECTS.filter((p) => p.status === "completed");
  const archivedProjects = PROJECTS.filter((p) => p.status === "archived");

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
            <div className="rounded-lg border border-border bg-card p-4 mb-8">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary text-xs">📦</span>
                </div>
                <span className="text-sm font-medium text-foreground">
                  PrimMiya / projects
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                A collection of my personal and open-source projects.
              </p>
            </div>

            {/* Search and filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Find a project..."
                  className="w-full h-9 pl-9 pr-3 text-sm bg-secondary border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                />
              </div>
              <div className="flex gap-2">
                <select className="h-9 px-3 text-sm bg-secondary border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary">
                  <option value="">Language</option>
                  <option value="typescript">TypeScript</option>
                  <option value="javascript">JavaScript</option>
                  <option value="go">Go</option>
                </select>
                <select className="h-9 px-3 text-sm bg-secondary border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary">
                  <option value="">Status</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            {/* Active Projects */}
            {activeProjects.length > 0 && (
              <section className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-medium text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Active Projects
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {activeProjects.length} projects
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {activeProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </section>
            )}

            {/* Completed Projects */}
            {completedProjects.length > 0 && (
              <section className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-medium text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    Completed Projects
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {completedProjects.length} projects
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {completedProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </section>
            )}

            {/* Archived Projects */}
            {archivedProjects.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-medium text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground" />
                    Archived Projects
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {archivedProjects.length} projects
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {archivedProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </section>
            )}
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
