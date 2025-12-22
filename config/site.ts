export const siteConfig = {
  name: "Koh Sakano",
  url: "https://kohbanye.com",
  description: "Portfolio and notes by Koh",
  mainNav: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Notes", href: "/notes" },
    { title: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
