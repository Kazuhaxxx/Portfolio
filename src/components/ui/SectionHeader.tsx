import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        <span className="text-cyan-700 dark:text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-3 block">
          {label}
        </span>
      )}
      <h2
        id={id}
        className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight"
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
