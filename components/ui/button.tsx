import { cn } from "@/lib";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "default" | "secondary" | "ghost" | "destructive" | "link";
type ButtonSize = "sm" | "md" | "lg" | "icon";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
};

const baseStyles =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background";

const variantStyles: Record<ButtonVariant, string> = {
  default:
    "bg-foreground text-background hover:bg-foreground/90 focus-visible:ring-foreground",
  secondary:
    "bg-card text-foreground border border-border hover:bg-card/80 focus-visible:ring-foreground",
  ghost: "hover:bg-foreground/5 text-foreground focus-visible:ring-foreground",
  destructive:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600",
  link: "text-foreground underline-offset-4 hover:underline focus-visible:ring-foreground",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-10 w-10",
};

export function Button({
  className,
  variant = "default",
  size = "md",
  leftIcon,
  rightIcon,
  isLoading,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {leftIcon ? <span className="mr-2 inline-flex">{leftIcon}</span> : null}
      <span className={cn(isLoading ? "opacity-0" : undefined)}>
        {children}
      </span>
      {rightIcon ? <span className="ml-2 inline-flex">{rightIcon}</span> : null}
      {isLoading ? (
        <span className="absolute inline-flex h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
    </button>
  );
}
