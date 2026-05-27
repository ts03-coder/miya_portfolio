"use client";

import { MapPin, Link as LinkIcon, Building2, GitCommit, FolderGit2 } from "lucide-react";

export function ProfileSidebar() {
  return (
    <aside className="w-full lg:w-80 shrink-0">
      {/* Avatar */}
      <div className="relative mb-4">
        <div className="w-full aspect-square max-w-[296px] rounded-full overflow-hidden border-2 border-border bg-secondary">
          <img src="https://avatars.githubusercontent.com/u/207513326" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div className="absolute bottom-4 right-4 lg:right-auto lg:left-52 w-10 h-10 rounded-full bg-primary flex items-center justify-center border-2 border-background">
          <span className="text-lg">👨‍🎨</span>
        </div>
      </div>

      {/* Name & Username */}
      <div className="mb-4">
        <h1 className="text-2xl font-semibold text-foreground">Pryimachuk Mariia</h1>
        <p className="text-xl text-muted-foreground font-light">PrimMiya</p>
      </div>

      {/* Bio */}
      <p className="text-foreground mb-4 leading-relaxed">
        Frontend Developer passionate about crafting beautiful and responsive web interfaces. 
        I love open source, TypeScript, and turning complex ideas into delightful user experiences.
      </p>

      {/* Info */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Building2 className="w-4 h-4" />
          <a href="https://github.com/kpefk" className="text-primary hover:underline">
            @kpefk
          </a>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>Kovel, Ukraine</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <FolderGit2 className="w-4 h-4" />
          <a href="https://github.com/PrimMiya" className="text-primary hover:underline">
            My GitHub
          </a>
        </div>
      </div>

    </aside>
  );
}
