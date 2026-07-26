import { clsx } from 'clsx';

interface Props {
  price: number;
  discountPercentage?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceTag({
  price,
  discountPercentage = 0,
  className,
  size = 'md',
}: Props) {
  const originalPrice =
    discountPercentage > 0
      ? price / (1 - discountPercentage / 100)
      : null;

  const sizeMap = {
    sm: { price: 'text-base', original: 'text-xs', badge: 'text-[10px]' },
    md: { price: 'text-xl', original: 'text-sm', badge: 'text-xs' },
    lg: { price: 'text-3xl', original: 'text-base', badge: 'text-sm' },
  };

  const s = sizeMap[size];

  return (
    <div className={clsx('flex flex-wrap items-center gap-2', className)}>
      <span
        className={clsx('font-bold', s.price)}
        style={{ color: 'var(--color-primary-glow)' }}
      >
        ${price.toFixed(2)}
      </span>
      {originalPrice && (
        <>
          <span
            className={clsx('line-through', s.original)}
            style={{ color: 'var(--color-text-dim)' }}
          >
            ${originalPrice.toFixed(2)}
          </span>
          <span
            className={clsx(
              'font-semibold rounded-full px-2 py-0.5',
              s.badge,
            )}
            style={{
              background: 'rgba(239,68,68,0.15)',
              color: 'var(--color-danger)',
            }}
          >
            -{Math.round(discountPercentage)}%
          </span>
        </>
      )}
    </div>
  );
}
