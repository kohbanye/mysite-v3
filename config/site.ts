export const siteConfig = {
  name: "mysite-v3",
  url: "https://example.com",
  description: "Portfolio and blog by Kohbanye",
  mainNav: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Projects", href: "/projects" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
