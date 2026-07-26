'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'littlenest_wishlist';

export function useWishlist() {
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setWishlist(new Set(JSON.parse(stored) as number[]));
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = useCallback((next: Set<number>) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      // ignore
    }
  }, []);

  const toggle = useCallback(
    (id: number) => {
      setWishlist((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const isWishlisted = useCallback(
    (id: number) => wishlist.has(id),
    [wishlist],
  );

  return { wishlist, toggle, isWishlisted };
}
