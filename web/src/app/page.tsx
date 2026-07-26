'use client';

import { useEffect, useRef, useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useWishlist } from '@/hooks/useWishlist';
import { useDebounce, useIntersection } from '@/hooks/useUtils';
import { ProductCard } from '@/components/ProductCard';
import { ProductCardSkeleton } from '@/components/LoadingSkeleton';
import { SearchBar } from '@/components/SearchBar';
import { CategoryChip } from '@/components/CategoryChip';
import { EmptyState, ErrorState } from '@/components/States';
import { Navbar } from '@/components/Navbar';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  const { toggle, isWishlisted } = useWishlist();

  // Products (infinite)
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useProducts(debouncedSearch, category);

  // Categories
  const { data: categories } = useCategories();

  // Intersection observer sentinel for "load more"
  const sentinelRef = useIntersection(
    () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    { rootMargin: '200px' },
  );

  const allProducts = data?.pages.flatMap((p) => p.products) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  return (
    <>
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-16 px-4"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.18) 0%, transparent 60%)',
        }}
      >
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest"
            style={{
              background: 'rgba(99,102,241,0.12)',
              color: 'var(--color-primary-glow)',
              border: '1px solid rgba(99,102,241,0.25)',
            }}
          >
            ✦ Powered by DummyJSON
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            style={{ color: 'var(--color-text)' }}
          >
            Discover{' '}
            <span
              style={{
                background:
                  'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-glow) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Amazing
            </span>{' '}
            Products
          </h1>

          <p
            className="text-base sm:text-lg max-w-xl mx-auto"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Browse thousands of products across every category. Search, filter,
            and save your favourites.
          </p>

          {/* Search */}
          <div className="flex justify-center pt-2">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </section>

      {/* ── Main ──────────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* Category chips */}
        {categories && categories.length > 0 && (
          <div className="mb-8 overflow-x-auto pb-2">
            <div className="flex gap-2 w-max">
              <CategoryChip
                label="All"
                slug=""
                isActive={category === ''}
                onClick={() => setCategory('')}
              />
              {categories.map((cat) => (
                <CategoryChip
                  key={cat.slug}
                  label={cat.name}
                  slug={cat.slug}
                  isActive={category === cat.slug}
                  onClick={setCategory}
                />
              ))}
            </div>
          </div>
        )}

        {/* Result meta */}
        {!isLoading && !isError && allProducts.length > 0 && (
          <p
            className="text-xs mb-5"
            style={{ color: 'var(--color-text-dim)' }}
          >
            Showing{' '}
            <span style={{ color: 'var(--color-text-muted)' }}>
              {allProducts.length}
            </span>{' '}
            of <span style={{ color: 'var(--color-text-muted)' }}>{total}</span>{' '}
            products
            {category && (
              <>
                {' '}in{' '}
                <span
                  className="capitalize"
                  style={{ color: 'var(--color-primary-glow)' }}
                >
                  {category}
                </span>
              </>
            )}
            {debouncedSearch && (
              <>
                {' '}for{' '}
                <span style={{ color: 'var(--color-primary-glow)' }}>
                  &ldquo;{debouncedSearch}&rdquo;
                </span>
              </>
            )}
          </p>
        )}

        {/* Error */}
        {isError && (
          <ErrorState
            message={(error as Error)?.message}
            onRetry={() => refetch()}
          />
        )}

        {/* Product grid */}
        {!isError && (
          <div
            id="products-grid"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4"
          >
            {/* Loading skeletons */}
            {isLoading &&
              Array.from({ length: 20 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}

            {/* Product cards */}
            {allProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={isWishlisted(product.id)}
                onWishlistToggle={toggle}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && allProducts.length === 0 && (
          <EmptyState
            title="No products found"
            description={
              debouncedSearch
                ? `No results for "${debouncedSearch}". Try a different search term.`
                : 'No products available in this category.'
            }
          />
        )}

        {/* Load more sentinel */}
        <div ref={sentinelRef} className="h-1" />

        {/* Fetching next page spinner */}
        {isFetchingNextPage && (
          <div className="flex justify-center py-8">
            <Loader2
              size={28}
              className="animate-spin"
              style={{ color: 'var(--color-primary)' }}
            />
          </div>
        )}
      </main>
    </>
  );
}
