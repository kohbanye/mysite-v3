export const siteConfig = {
  name: "kohbanye",
  url: "https://kohbanye.com",
  description: "Portfolio and blog by Koh",
  mainNav: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Projects", href: "/projects" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
