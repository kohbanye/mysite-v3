"use client";

import { cn } from "@/utils";
import { useEffect, useState } from "react";

interface ObfuscatedEmailProps {
  username: string;
  domain: string;
  className?: string;
}

export const ObfuscatedEmail = ({
  username,
  domain,
  className,
}: ObfuscatedEmailProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <span className={cn("text-muted-foreground", className)}>
        [Email Protected]
      </span>
    );
  }

  const email = `${username}@${domain}`;
  return (
    <a
      href={`mailto:${email}`}
      className={cn("hover:underline transition-colors", className)}
    >
      {email}
    </a>
  );
};
