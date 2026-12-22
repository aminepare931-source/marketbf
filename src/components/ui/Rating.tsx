import { formatRating } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type RatingProps = {
  value: number;
  count?: number;
  size?: number;
  className?: string;
};

export function Rating({ value, count, size = 13, className }: RatingProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 text-muted", className)}
    >
      <Icon name="star" size={size} filled className="text-gold" />
      <span className="tnum font-semibold text-ink-soft">
        {formatRating(value)}
      </span>
      {typeof count === "number" && (
        <span className="tnum text-muted">({count} avis)</span>
      )}
      <span className="sr-only">sur 5</span>
    </span>
  );
}
