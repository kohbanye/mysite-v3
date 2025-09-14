import { siteConfig } from "@/config/site";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-black/[.08] dark:border-white/[.145] py-6 text-sm">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between text-muted-foreground">
        <p>
          © {year} {siteConfig.name}
        </p>
        <p className="hidden sm:block">Built with Next.js</p>
      </div>
    </footer>
  );
};
