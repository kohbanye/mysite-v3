"use client";

import { cn } from "@/utils";
import type { HTMLAttributes, PropsWithChildren } from "react";
import { useEffect, useRef, useState } from "react";

type Props = PropsWithChildren & HTMLAttributes<HTMLDivElement>;

export const Reveal = ({ className, children, ...props }: Props) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      {...props}
    >
      {children}
    </div>
  );
};
