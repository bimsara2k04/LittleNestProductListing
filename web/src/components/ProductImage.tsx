'use client';

import Image from 'next/image';
import { useState } from 'react';
import { clsx } from 'clsx';
import { ImageOff } from 'lucide-react';

interface Props {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

export function ProductImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  priority,
}: Props) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error) {
    return (
      <div
        className={clsx(
          'flex items-center justify-center',
          fill ? 'absolute inset-0' : '',
          className,
        )}
        style={{ background: 'var(--color-surface-2)' }}
      >
        <ImageOff size={32} style={{ color: 'var(--color-text-dim)' }} />
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div
          className={clsx(
            'skeleton',
            fill ? 'absolute inset-0' : '',
            className,
          )}
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        className={clsx(
          'object-contain transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
          className,
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        priority={priority}
        unoptimized
      />
    </>
  );
}
