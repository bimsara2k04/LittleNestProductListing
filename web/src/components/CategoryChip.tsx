import { clsx } from 'clsx';

interface Props {
  label: string;
  slug: string;
  isActive: boolean;
  onClick: (slug: string) => void;
}

export function CategoryChip({ label, slug, isActive, onClick }: Props) {
  return (
    <button
      id={`category-${slug}`}
      onClick={() => onClick(isActive ? '' : slug)}
      aria-pressed={isActive}
      className={clsx(
        'flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all duration-200',
        isActive ? 'scale-105' : 'hover:scale-105',
      )}
      style={
        isActive
          ? {
              background: 'var(--color-primary)',
              color: '#fff',
              boxShadow: '0 0 12px rgba(99,102,241,0.5)',
            }
          : {
              background: 'var(--color-surface-2)',
              color: 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
            }
      }
    >
      {label}
    </button>
  );
}
