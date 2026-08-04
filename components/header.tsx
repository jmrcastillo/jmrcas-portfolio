// src/components/header.tsx
"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full bg-card px-6 py-3 border-t border-b flex items-center justify-between">
      {/* Navigation Links */}
      <nav className="flex items-center space-x-6 text-sm font-medium">
        <a
          href="#mc"
          className="text-foreground hover:text-cyan-500 transition-colors font-bold"
        >
          MC
        </a>
        <a
          href="#about"
          className="text-foreground/80 hover:text-foreground transition-colors"
        >
          About
        </a>
        <a
          href="#projects"
          className="text-foreground/80 hover:text-foreground transition-colors"
        >
          Project
        </a>
        <a
          href="#contact"
          className="text-foreground/80 hover:text-foreground transition-colors"
        >
          Contact Me
        </a>
      </nav>

      {/* Light / Dark Mode Toggle Indicator */}
      <div className="flex items-center space-x-2 bg-muted p-1 rounded-full border">
        <button
          aria-label="Light mode"
          className="p-1 rounded-full bg-background shadow-sm text-foreground"
        >
          <Sun className="w-4 h-4" />
        </button>
        <button
          aria-label="Dark mode"
          className="p-1 rounded-full text-muted-foreground hover:text-foreground"
        >
          <Moon className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

