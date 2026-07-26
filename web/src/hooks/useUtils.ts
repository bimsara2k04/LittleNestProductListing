import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Returns a debounced version of `value` that only updates after `delay` ms.
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}

/**
 * IntersectionObserver hook used for "load more" sentinel.
 */
export function useIntersection(
  callback: () => void,
  options?: IntersectionObserverInit,
) {
  const ref = useRef<HTMLDivElement | null>(null);

  const stableCallback = useCallback(callback, [callback]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) stableCallback();
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, [stableCallback, options]);

  return ref;
}
