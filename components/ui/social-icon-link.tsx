import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  label: string;
  icon: ReactNode;
  className?: string;
};

export const SocialIconLink = ({ href, label, icon, className }: Props) => {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer me"
      aria-label={label}
      className={
        className ??
        "inline-flex items-center justify-center rounded-md border border-border bg-background hover:bg-foreground/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ring-offset-background h-10 w-10"
      }
    >
      {icon}
      <span className="sr-only">{label}</span>
    </Link>
  );
};
