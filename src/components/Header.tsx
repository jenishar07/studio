"use client";

import { Leaf } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 md:px-8 border-b border-border/50">
      <div className="flex items-center gap-2">
        <Leaf className="h-7 w-7 text-primary" />
        <h1 className="text-2xl font-bold text-foreground font-headline">
          Zenith Study
        </h1>
      </div>
      <ThemeToggle />
    </header>
  );
}
