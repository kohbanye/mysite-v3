import { cn } from "@/lib";
import type { HTMLAttributes } from "react";

type BadgeVariant = "default" | "secondary" | "outline";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const baseStyles =
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors";

const variantStyles: Record<BadgeVariant, string> = {
  default: "border-transparent bg-foreground text-background",
  secondary: "border-transparent bg-card text-foreground",
  outline: "border-border text-foreground",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    />
  );
}
