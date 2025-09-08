"use client";

import { siteConfig } from "@/config/site";
import Link from "next/link";
import { useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative">
      {/* Desktop */}
      <ul className="hidden md:flex items-center gap-6 text-sm">
        {siteConfig.mainNav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="hover:underline underline-offset-4"
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile */}
      <button
        type="button"
        aria-label="Open menu"
        className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded border border-black/[.08] dark:border-white/[.145]"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="i-[menu]">≡</span>
      </button>
      {open ? (
        <div className="absolute right-0 mt-2 w-48 rounded-md border border-black/[.08] dark:border-white/[.145] bg-background shadow-lg md:hidden">
          <ul className="py-2">
            {siteConfig.mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block px-4 py-2 text-sm hover:bg-black/[.05] dark:hover:bg-white/[.06]"
                  onClick={() => setOpen(false)}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
