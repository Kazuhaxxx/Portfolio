import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-medium px-2.5 py-1 rounded",
        variant === "default" &&
          "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700",
        variant === "accent" &&
          "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-600/20 dark:border-cyan-500/20",
        className
      )}
    >
      {children}
    </span>
  );
}
