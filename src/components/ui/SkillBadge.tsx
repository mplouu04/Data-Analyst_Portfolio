import { cn } from "@/lib/utils";
import type { SkillLevel } from "@/data/skills";

interface SkillBadgeProps {
  level: SkillLevel;
  className?: string;
}

const levelStyles: Record<SkillLevel, string> = {
  Beginner: "bg-muted/20 text-muted border-muted/30",
  Intermediate: "bg-secondary/20 text-secondary border-secondary/30",
  Advanced: "bg-success/20 text-success border-success/30",
};

export function SkillBadge({ level, className }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium",
        levelStyles[level],
        className
      )}
    >
      {level}
    </span>
  );
}
