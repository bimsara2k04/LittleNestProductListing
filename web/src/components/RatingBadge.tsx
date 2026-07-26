import { Star } from 'lucide-react';
import { clsx } from 'clsx';

interface Props {
  rating: number;
  className?: string;
  showCount?: boolean;
}

export function RatingBadge({ rating, className, showCount }: Props) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4;

  return (
    <div
      className={clsx('flex items-center gap-1.5', className)}
      aria-label={`Rating: ${rating} out of 5`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={13}
            className={clsx(
              'transition-colors',
              i <= full
                ? 'fill-amber-400 text-amber-400'
                : i === full + 1 && half
                  ? 'fill-amber-400/50 text-amber-400'
                  : 'fill-transparent text-slate-600',
            )}
          />
        ))}
      </div>
      {showCount && (
        <span
          className="text-xs font-medium"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
