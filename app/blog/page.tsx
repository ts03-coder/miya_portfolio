import Link from "next/link";
import { ProfileHeader } from "@/components/profile-header";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { ProfileNav } from "@/components/profile-nav";
import { Calendar, Clock, Tag } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function BlogPostCard({ post }: { post: (typeof BLOG_POSTS)[0] }) {
  return (
    <article className="rounded-lg border border-border bg-card p-5 hover:border-primary/50 transition-colors">
      <Link href={`/blog/${post.slug}`} className="block">
        <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors mb-2">
          {post.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {post.excerpt}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(post.date)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readTime}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-secondary text-muted-foreground"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </article>
  );
}

export default function BlogPage() {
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
                  <span className="text-primary text-xs">📝</span>
                </div>
                <span className="text-sm font-medium text-foreground">
                  PrimMiya / blog
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Thoughts on web development, programming, and technology.
              </p>
            </div>

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-medium text-foreground">
                All Posts
              </h2>
              <span className="text-sm text-muted-foreground">
                {BLOG_POSTS.length} articles
              </span>
            </div>

            <div className="space-y-4">
              {BLOG_POSTS.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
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
