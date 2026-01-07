"use client";

import { ThemeToggle } from './ThemeToggle';
import PixelArtCherry from './art/PixelArtCherry';

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 md:px-8 border-b border-border/50">
      <div className="flex items-center gap-3">
        <PixelArtCherry />
        <h1 className="text-2xl font-bold text-foreground font-headline">
          Fously
        </h1>
      </div>
      <ThemeToggle />
    </header>
  );
}
