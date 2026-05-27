"use client";

import { GitCommit, GitPullRequest, MessageSquare, Star } from "lucide-react";

interface ActivityItem {
  type: "commit" | "pr" | "comment" | "star";
  repo: string;
  message: string;
  time: string;
}

const ACTIVITY: ActivityItem[] = [
  {
    type: "commit",
    repo: "next-portfolio",
    message: "feat: add dark mode support",
    time: "2 hours ago",
  },
  {
    type: "pr",
    repo: "react-hooks-collection",
    message: "Merged PR #42: Add useDebounce hook",
    time: "5 hours ago",
  },
  {
    type: "star",
    repo: "vercel/next.js",
    message: "Starred",
    time: "1 day ago",
  },
  {
    type: "comment",
    repo: "ui-components",
    message: "Reviewed PR #128",
    time: "2 days ago",
  },
  {
    type: "commit",
    repo: "api-toolkit",
    message: "fix: resolve rate limiting issue",
    time: "3 days ago",
  },
];

const ICONS = {
  commit: GitCommit,
  pr: GitPullRequest,
  comment: MessageSquare,
  star: Star,
};

const ICON_COLORS = {
  commit: "text-primary",
  pr: "text-purple-400",
  comment: "text-blue-400",
  star: "text-yellow-400",
};

export function ActivityOverview() {
  return (
    <section className="mt-6">
      <h2 className="text-base font-medium text-foreground mb-4">
        Contribution activity
      </h2>
      
      <div className="space-y-1">
        {ACTIVITY.map((item, i) => {
          const Icon = ICONS[item.type];
          const iconColor = ICON_COLORS[item.type];
          
          return (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors group"
            >
              <div className={`p-1.5 rounded-full bg-secondary ${iconColor}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  <a href="#" className="font-medium hover:text-primary hover:underline">
                    {item.repo}
                  </a>
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {item.message}
                </p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg transition-colors">
        Show more activity
      </button>
    </section>
  );
}
