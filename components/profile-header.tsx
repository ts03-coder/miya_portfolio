"use client";

import { Bell, Plus, ChevronDown, Menu } from "lucide-react";

export function ProfileHeader() {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-2 hover:bg-secondary rounded-md">
            <Menu className="w-5 h-5 text-foreground" />
          </button>
          
          {/* Logo */}
          <a href="#" className="flex items-center">
            <svg className="w-8 h-8 text-foreground" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
            </svg>
          </a>
        </div>
          
        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Create new */}
          <button className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-foreground bg-secondary hover:bg-secondary/80 border border-border rounded-md transition-colors">
            <Plus className="w-4 h-4" />
            <ChevronDown className="w-3 h-3" />
          </button>
          
          {/* Notifications */}
          <button className="relative p-2 hover:bg-secondary rounded-md">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
          </button>
          
          {/* Profile */}
          <button className="flex items-center gap-1 p-0.5 hover:bg-secondary rounded-full">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/50 to-primary/20 flex items-center justify-center text-sm font-bold text-primary">
              A
            </div>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
}
