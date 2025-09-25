"use client";

import { Navigation } from "@/components/layout/Navigation";

export const Header = () => {
  return (
    <header className="w-full border-b border-black/[.08] dark:border-white/[.145] bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 h-14 flex items-center justify-end">
        <Navigation />
      </div>
    </header>
  );
};
