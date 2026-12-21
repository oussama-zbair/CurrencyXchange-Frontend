import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatChange } from "@/lib/marketFormat";

interface ChangeBadgeProps {
  percent: number | null;
  className?: string;
}

export const ChangeBadge = ({ percent, className }: ChangeBadgeProps) => {
  const { text, direction } = formatChange(percent);
  const label =
    direction === "none"
      ? "change not available"
      : `${direction === "flat" ? "unchanged" : direction} ${Math.abs(percent ?? 0).toFixed(2)} percent`;
  const Icon = direction === "up" ? ArrowUpRight : direction === "down" ? ArrowDownRight : Minus;

  return (
    <span
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-sm font-medium",
        direction === "up" && "text-success bg-success/10",
        direction === "down" && "text-destructive bg-destructive/10",
        (direction === "flat" || direction === "none") && "text-muted-foreground bg-muted",
        className,
      )}
    >
      {direction !== "none" && <Icon className="h-4 w-4" aria-hidden="true" />}
      {text}
    </span>
  );
};
