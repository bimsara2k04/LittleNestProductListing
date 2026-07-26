import { clsx } from 'clsx';

interface Props {
  className?: string;
}

export function LoadingSkeleton({ className }: Props) {
  return (
    <div className={clsx('skeleton', className)} aria-hidden="true" />
  );
}

export function ProductCardSkeleton() {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      aria-label="Loading product"
    >
      {/* Image */}
      <LoadingSkeleton className="w-full aspect-square" />
      {/* Body */}
      <div className="p-4 space-y-3">
        <LoadingSkeleton className="h-4 w-3/4 rounded" />
        <LoadingSkeleton className="h-3 w-1/2 rounded" />
        <div className="flex items-center justify-between pt-1">
          <LoadingSkeleton className="h-5 w-20 rounded" />
          <LoadingSkeleton className="h-5 w-12 rounded" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <LoadingSkeleton className="h-6 w-48 rounded" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <LoadingSkeleton className="aspect-square rounded-2xl" />
        <div className="space-y-5">
          <LoadingSkeleton className="h-8 w-4/5 rounded" />
          <LoadingSkeleton className="h-5 w-2/5 rounded" />
          <LoadingSkeleton className="h-10 w-1/3 rounded" />
          <LoadingSkeleton className="h-4 w-full rounded" />
          <LoadingSkeleton className="h-4 w-4/5 rounded" />
          <LoadingSkeleton className="h-4 w-3/5 rounded" />
        </div>
      </div>
    </div>
  );
}
