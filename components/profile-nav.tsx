"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Book, FileText, Package } from "lucide-react";

const TABS = [
  { id: "overview", label: "Overview", icon: Book, count: null, href: "/" },
  { id: "blog", label: "Blog", icon: FileText, count: 12, href: "/blog" },
  { id: "projects", label: "Projects", icon: Package, count: 8, href: "/projects" },
];

export function ProfileNav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-border">
      <div className="flex gap-1 overflow-x-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href || 
            (tab.id === "blog" && pathname.startsWith("/blog")) ||
            (tab.id === "projects" && pathname.startsWith("/projects"));
          
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                isActive
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  isActive ? "bg-secondary" : "bg-secondary/50"
                }`}>
                  {tab.count.toLocaleString()}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
