import { PackageSearch, ServerCrash } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 fade-in">
      <div
        className="rounded-2xl p-6"
        style={{ background: 'var(--color-surface)' }}
      >
        <PackageSearch size={48} style={{ color: 'var(--color-text-dim)' }} />
      </div>
      <h3
        className="text-lg font-semibold"
        style={{ color: 'var(--color-text)' }}
      >
        {title}
      </h3>
      <p className="text-sm text-center max-w-xs" style={{ color: 'var(--color-text-muted)' }}>
        {description}
      </p>
    </div>
  );
}

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 fade-in">
      <div
        className="rounded-2xl p-6"
        style={{ background: 'rgba(239,68,68,0.1)' }}
      >
        <ServerCrash size={48} style={{ color: 'var(--color-danger)' }} />
      </div>
      <h3 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
        Something went wrong
      </h3>
      <p className="text-sm text-center max-w-xs" style={{ color: 'var(--color-text-muted)' }}>
        {message || 'Failed to load data. Please try again.'}
      </p>
      {onRetry && (
        <button
          id="retry-btn"
          onClick={onRetry}
          className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{ background: 'var(--color-primary)', color: '#fff' }}
        >
          Try Again
        </button>
      )}
    </div>
  );
}
