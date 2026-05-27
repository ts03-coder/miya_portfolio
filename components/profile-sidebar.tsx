"use client";

import { MapPin, Link as LinkIcon, Building2 } from "lucide-react";

export function ProfileSidebar() {
  return (
    <aside className="w-full lg:w-80 shrink-0">
      {/* Avatar */}
      <div className="relative mb-4">
        <div className="w-full aspect-square max-w-[296px] rounded-full overflow-hidden border-2 border-border bg-secondary">
          <div className="w-full h-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
            <span className="text-8xl font-bold text-primary">A</span>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 lg:right-auto lg:left-52 w-10 h-10 rounded-full bg-primary flex items-center justify-center border-2 border-background">
          <span className="text-lg">🚀</span>
        </div>
      </div>

      {/* Name & Username */}
      <div className="mb-4">
        <h1 className="text-2xl font-semibold text-foreground">Alex Developer</h1>
        <p className="text-xl text-muted-foreground font-light">alexdev</p>
      </div>

      {/* Bio */}
      <p className="text-foreground mb-4 leading-relaxed">
        Full Stack Developer passionate about building modern web applications. 
        I love open source, TypeScript, and creating delightful user experiences.
      </p>

      {/* Edit Profile Button */}
      <button className="w-full py-1.5 px-4 text-sm font-medium rounded-md border border-border bg-secondary hover:bg-secondary/80 text-foreground transition-colors mb-4">
        Edit profile
      </button>

      {/* Info */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Building2 className="w-4 h-4" />
          <span>Tech Company Inc.</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>San Francisco, CA</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <LinkIcon className="w-4 h-4" />
          <a href="#" className="text-primary hover:underline">
            alexdev.io
          </a>
        </div>
      </div>

    </aside>
  );
}
